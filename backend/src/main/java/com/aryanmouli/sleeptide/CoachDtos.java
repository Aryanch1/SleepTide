package com.aryanmouli.sleeptide;

/** Request/response shapes for the SleepTide sleep coach service. */
public final class CoachDtos {
  private CoachDtos() {}

  public record CoachRequest(
      int checklistDone, int checklistTotal, String bedtime, double recentQuality, int hour) {}

  public record CoachResponse(String tip, String source) {}
}
