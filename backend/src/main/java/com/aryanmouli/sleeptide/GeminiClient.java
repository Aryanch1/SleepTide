package com.aryanmouli.sleeptide;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Calls Google Gemini (gemini-3.5-flash-lite) through the OpenAI-compatible
 * endpoint, asking for one short general wellness wind down tip as strict
 * JSON. The API key comes from the GEMINI_API_KEY environment variable
 * only — it never appears in code, the repo, or the app. When no key is
 * set, or the call fails, the caller falls back to the rule-based demo
 * coach instead of failing the request. Wellness only: the prompt bans
 * diagnosis, treatment and medical claims.
 */
@Service
public class GeminiClient implements AiCoach {

  private static final String SYSTEM_PROMPT =
      "You are a calm sleep routine coach giving ONE short general wellness wind down tip "
          + "(2-3 sentences). Reply with ONLY a JSON object, no markdown fences, no extra text, "
          + "with exactly one field: tip. Use ONLY the details given: checklist steps done and "
          + "total, the planned bedtime, recent sleep quality (0 means unknown), and the hour. "
          + "Be warm and gentle, never alarming. Never diagnose, never name a condition or a "
          + "treatment, and never give medical advice. End with a calm, kind note.";

  private final String apiKey;
  private final String model;
  private final String baseUrl;
  private final HttpClient http;
  private final ObjectMapper mapper;

  @Autowired
  public GeminiClient(
      @Value("${sleeptide.gemini.api-key:}") String apiKey,
      @Value("${sleeptide.gemini.model:gemini-3.5-flash-lite}") String model,
      @Value("${sleeptide.gemini.base-url:https://generativelanguage.googleapis.com/v1beta/openai/}")
          String baseUrl) {
    this(apiKey, model, baseUrl, HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build(),
        new ObjectMapper());
  }

  GeminiClient(String apiKey, String model, String baseUrl, HttpClient http, ObjectMapper mapper) {
    this.apiKey = apiKey == null ? "" : apiKey.trim();
    this.model = model;
    this.baseUrl = baseUrl.endsWith("/") ? baseUrl : baseUrl + "/";
    this.http = http;
    this.mapper = mapper;
  }

  public boolean isConfigured() {
    return !apiKey.isBlank();
  }

  @Override
  public CoachDtos.CoachResponse coach(CoachDtos.CoachRequest req) throws Exception {
    if (!isConfigured()) {
      throw new IllegalStateException("GEMINI_API_KEY is not set");
    }
    String userText = "Checklist done: " + req.checklistDone() + " of " + req.checklistTotal() + "\n"
        + "Planned bedtime: " + CoachWriter.cleanBedtime(req.bedtime()) + "\n"
        + "Recent sleep quality (0-5, 0 unknown): " + req.recentQuality() + "\n"
        + "Current hour (0-23): " + req.hour() + "\n";
    String body = mapper.writeValueAsString(new ChatRequest(
        model,
        List.of(new ChatMessage("system", SYSTEM_PROMPT), new ChatMessage("user", userText)),
        0.3));
    HttpRequest request = HttpRequest.newBuilder()
        .uri(URI.create(baseUrl + "chat/completions"))
        .header("Content-Type", "application/json")
        .header("Authorization", "Bearer " + apiKey)
        .timeout(Duration.ofSeconds(30))
        .POST(HttpRequest.BodyPublishers.ofString(body))
        .build();
    HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString());
    if (response.statusCode() < 200 || response.statusCode() >= 300) {
      throw new IllegalStateException("Gemini returned HTTP " + response.statusCode());
    }
    JsonNode root = mapper.readTree(response.body());
    JsonNode content = root.path("choices").path(0).path("message").path("content");
    if (!content.isTextual()) {
      throw new IllegalStateException("Gemini returned no text content");
    }
    String json = content.asText().trim();
    if (json.startsWith("```")) {
      json = json.replaceFirst("(?s)^```(?:json)?\\s*", "").replaceFirst("(?s)\\s*```$", "");
    }
    JsonNode data = mapper.readTree(json);
    String tip = data.path("tip").asText("");
    if (tip.isBlank()) {
      throw new IllegalStateException("Gemini returned an empty tip");
    }
    return new CoachDtos.CoachResponse(tip, "live");
  }

  private record ChatRequest(String model, List<ChatMessage> messages, double temperature) {}

  private record ChatMessage(String role, String content) {}
}
