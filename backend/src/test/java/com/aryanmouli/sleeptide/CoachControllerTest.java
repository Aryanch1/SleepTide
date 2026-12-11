package com.aryanmouli.sleeptide;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.http.HttpClient;
import java.time.Duration;
import java.util.Map;
import org.junit.jupiter.api.Test;

class CoachControllerTest {

  private static CoachController controller() {
    GeminiClient gemini = new GeminiClient("", "gemini-3.5-flash-lite",
        "https://generativelanguage.googleapis.com/v1beta/openai/",
        HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build(),
        new ObjectMapper());
    return new CoachController(gemini, new CoachWriter());
  }

  @Test
  void healthReturnsOk() {
    Map<String, String> health = controller().health();
    assertEquals("ok", health.get("status"));
    assertEquals("sleeptide", health.get("app"));
  }

  @Test
  void coachWithoutKeyReturnsDemoTip() {
    CoachDtos.CoachResponse r = controller().coach(new CoachDtos.CoachRequest(3, 5, "10:30 PM", 4, 21));
    assertEquals("demo", r.source());
    assertTrue(r.tip().length() > 20);
  }

  @Test
  void coachWithEmptyRequestStillAnswers() {
    CoachDtos.CoachResponse r = controller().coach(new CoachDtos.CoachRequest(0, 0, "", 0, 0));
    assertEquals("demo", r.source());
    assertTrue(r.tip().length() > 20);
  }
}
