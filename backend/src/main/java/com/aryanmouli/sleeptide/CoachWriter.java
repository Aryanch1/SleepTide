package com.aryanmouli.sleeptide;

import org.springframework.stereotype.Service;

/**
 * Rule-based sleep coach: gives one short plain wind down tip from
 * exactly tonight checklist progress, the hour, the planned bedtime
 * and recent sleep quality — nothing invented, no medical claims.
 * Used as the honest demo fallback when no Gemini key is set
 * (source "demo"), and as the safety net when the live call fails.
 * Mirrors the on-device demo coach in the app (lib/demoCoach.ts).
 * General wellness only, not medical advice.
 */
@Service
public class CoachWriter implements AiCoach {

  static String cleanBedtime(String bedtime) {
    return bedtime == null || bedtime.isBlank() ? "10:30 PM" : bedtime.trim();
  }

  @Override
  public CoachDtos.CoachResponse coach(CoachDtos.CoachRequest req) {
    int total = Math.max(1, req.checklistTotal());
    int done = Math.min(total, Math.max(0, req.checklistDone()));
    int hour = Math.min(23, Math.max(0, req.hour()));
    double quality = Math.min(5, Math.max(0, req.recentQuality()));
    int remaining = total - done;
    String bedtime = cleanBedtime(req.bedtime());
    String tip;
    if (done >= total) {
      tip = "Your whole wind down list is done — lovely work. Keep the room dim and cool, "
          + "put the phone to rest, and let bedtime at " + bedtime + " arrive without rushing.";
    } else if (hour >= 22) {
      tip = "It is getting late and " + remaining + (remaining == 1 ? " step is" : " steps are")
          + " still open. Skip to the calmest one — dim lights and slow breathing — and head "
          + "toward bed near " + bedtime + " rather than finishing everything perfectly.";
    } else if (quality > 0 && quality < 3) {
      tip = "Recent nights have felt light, so give tonight extra calm: start the checklist "
          + "a little earlier, keep screens low after dinner, and aim for lights out near "
          + bedtime + ". Small steady evenings help more than one perfect night.";
    } else if (done == 0) {
      tip = "Nothing ticked off yet, and that is fine. Start with the first small step now — "
          + "dim one light — and let the list carry you gently toward " + bedtime + ".";
    } else if (remaining == 1) {
      tip = "Just one step left tonight. Finish it slowly, then let the day go. A regular "
          + "lights out time near " + bedtime + " is one of the kindest habits for sleep.";
    } else {
      tip = "You are part way there — " + done + " of " + total + " wind down steps done. "
          + "Keep moving one calm step at a time, and keep " + bedtime
          + " as your gentle target for lights out.";
    }
    return new CoachDtos.CoachResponse(tip, "demo");
  }
}
