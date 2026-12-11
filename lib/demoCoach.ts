import type { CoachResult } from './types';
/**
 * SleepTide on-device demo coach. Mirrors the Java backend in
 * backend/ (POST /api/coach) so the app works fully offline. Tips are
 * honest, rule based and labelled DEMO: they look at tonight checklist
 * progress, the time of day, the planned bedtime and recent sleep
 * quality, and give one short plain wind down tip. General wellness
 * only, never medical advice or diagnosis.
 */
export interface CoachInput {
  checklistDone: number;
  checklistTotal: number;
  bedtime: string;
  recentQuality: number;
  hour: number;
}
export function buildDemoTip(input: CoachInput): CoachResult {
  const total = Math.max(1, Math.round(input.checklistTotal || 5));
  const done = Math.min(total, Math.max(0, Math.round(input.checklistDone || 0)));
  const hour = Math.min(23, Math.max(0, Math.round(input.hour || 21)));
  const quality = Math.min(5, Math.max(0, input.recentQuality || 0));
  const remaining = total - done;
  const bedtime = (input.bedtime || '10:30 PM').trim() || '10:30 PM';
  let tip: string;
  if (done >= total) {
    tip = `Your whole wind down list is done — lovely work. Keep the room dim and cool, put the phone to rest, and let bedtime at ${bedtime} arrive without rushing.`;
  } else if (hour >= 22) {
    tip = `It is getting late and ${remaining} ${remaining === 1 ? 'step is' : 'steps are'} still open. Skip to the calmest one — dim lights and slow breathing — and head toward bed near ${bedtime} rather than finishing everything perfectly.`;
  } else if (quality > 0 && quality < 3) {
    tip = `Recent nights have felt light, so give tonight extra calm: start the checklist a little earlier, keep screens low after dinner, and aim for lights out near ${bedtime}. Small steady evenings help more than one perfect night.`;
  } else if (done === 0) {
    tip = `Nothing ticked off yet, and that is fine. Start with the first small step now — dim one light — and let the list carry you gently toward ${bedtime}.`;
  } else if (remaining === 1) {
    tip = `Just one step left tonight. Finish it slowly, then let the day go. A regular lights out time near ${bedtime} is one of the kindest habits for sleep.`;
  } else {
    tip = `You are part way there — ${done} of ${total} wind down steps done. Keep moving one calm step at a time, and keep ${bedtime} as your gentle target for lights out.`;
  }
  return { tip, source: 'demo' };
}
