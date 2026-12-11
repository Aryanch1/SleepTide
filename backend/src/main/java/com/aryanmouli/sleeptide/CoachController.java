package com.aryanmouli.sleeptide;

import java.util.Map;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

/**
 * Coach endpoints. POST /api/coach answers with a live Gemini tip when
 * GEMINI_API_KEY is set, and with the honest rule-based demo tip
 * otherwise — the app always says which mode answered.
 */
@RestController
public class CoachController {

  private final GeminiClient gemini;
  private final CoachWriter writer;

  public CoachController(GeminiClient gemini, CoachWriter writer) {
    this.gemini = gemini;
    this.writer = writer;
  }

  @GetMapping("/api/health")
  public Map<String, String> health() {
    return Map.of("status", "ok", "app", "sleeptide");
  }

  @PostMapping(value = "/api/coach", consumes = MediaType.APPLICATION_JSON_VALUE)
  public CoachDtos.CoachResponse coach(@RequestBody CoachDtos.CoachRequest request) {
    if (gemini.isConfigured()) {
      try {
        return gemini.coach(request);
      } catch (Exception e) {
        // Live failed — fall through to the demo coach, never fail the request.
      }
    }
    return writer.coach(request);
  }
}
