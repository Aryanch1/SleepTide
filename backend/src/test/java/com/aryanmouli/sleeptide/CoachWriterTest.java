package com.aryanmouli.sleeptide;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class CoachWriterTest {
  private final CoachWriter writer = new CoachWriter();

  private static CoachDtos.CoachRequest req(int done, int total, String bedtime, double quality, int hour) {
    return new CoachDtos.CoachRequest(done, total, bedtime, quality, hour);
  }

  @Test
  void allDoneCelebratesAndNamesBedtime() {
    CoachDtos.CoachResponse r = writer.coach(req(5, 5, "10:45 PM", 4, 21));
    assertEquals("demo", r.source());
    assertTrue(r.tip().contains("whole wind down list is done"));
    assertTrue(r.tip().contains("10:45 PM"));
  }

  @Test
  void lateHourWithStepsOpenSuggestsSkippingToCalmest() {
    CoachDtos.CoachResponse r = writer.coach(req(2, 5, "11:00 PM", 4, 23));
    assertTrue(r.tip().contains("3 steps are"));
    assertTrue(r.tip().contains("11:00 PM"));
  }

  @Test
  void lateHourSingularStepGrammar() {
    CoachDtos.CoachResponse r = writer.coach(req(4, 5, "10:30 PM", 4, 22));
    assertTrue(r.tip().contains("1 step is"));
  }

  @Test
  void lowRecentQualityGetsExtraCalmTip() {
    CoachDtos.CoachResponse r = writer.coach(req(1, 5, "10:30 PM", 2, 20));
    assertTrue(r.tip().contains("extra calm"));
  }

  @Test
  void nothingDoneGetsGentleStart() {
    CoachDtos.CoachResponse r = writer.coach(req(0, 5, "10:30 PM", 0, 19));
    assertTrue(r.tip().contains("Nothing ticked off yet"));
  }

  @Test
  void oneRemainingGetsRegularTimeTip() {
    CoachDtos.CoachResponse r = writer.coach(req(4, 5, "10:15 PM", 4, 20));
    assertTrue(r.tip().contains("Just one step left"));
    assertTrue(r.tip().contains("10:15 PM"));
  }

  @Test
  void partWayReportsProgress() {
    CoachDtos.CoachResponse r = writer.coach(req(2, 5, "10:30 PM", 4, 20));
    assertTrue(r.tip().contains("2 of 5"));
  }

  @Test
  void blankBedtimeFallsBackToDefault() {
    CoachDtos.CoachResponse r = writer.coach(req(0, 5, "  ", 0, 19));
    assertTrue(r.tip().contains("10:30 PM"));
  }

  @Test
  void outOfRangeValuesAreClamped() {
    CoachDtos.CoachResponse r = writer.coach(req(99, 5, "10:30 PM", 9, 25));
    assertEquals("demo", r.source());
    assertTrue(r.tip().contains("whole wind down list is done"));
  }

  @Test
  void tipsNeverMakeMedicalClaims() {
    String[] banned = {"diagnos", "insomnia", "prescri", "treatment for", "cure"};
    for (CoachDtos.CoachRequest q : new CoachDtos.CoachRequest[] {
        req(5, 5, "10:30 PM", 4, 21), req(0, 5, "10:30 PM", 1, 23), req(2, 5, "10:30 PM", 2, 20)}) {
      String tip = writer.coach(q).tip().toLowerCase();
      for (String b : banned) assertFalse(tip.contains(b), "tip must not contain: " + b);
    }
  }
}
