/** SleepTide types: wind down checklist, sleep log entries, streaks and history. Wellness only. */
export interface ChecklistItem { id: string; label: string; timeLabel: string; done: boolean; isDemo: boolean; }
export interface SleepEntry { id: string; dateLabel: string; bedtime: string; wakeTime: string; quality: number; note: string; isDemo: boolean; at: number; }
export interface HistoryEntry { id: string; at: number; title: string; refId: string | null; bedtime: string | null; wakeTime: string | null; quality: number | null; }
export interface CoachResult { tip: string; source: 'live' | 'demo'; }
export interface UserProfile { uid: string; name: string | null; email: string | null; photo: string | null; provider: string | null; }
export const DISCLAIMER = 'General wellness only, not medical advice. SleepTide shares everyday wind down ideas and a simple sleep log. It does not diagnose or treat any condition. If sleep problems keep troubling you, please talk with your doctor.';
export const DEMO_NOTE = 'Demo nights, a demo checklist and demo history are shown so you can see how SleepTide works. They are labelled DEMO and can be cleared in Settings.';
export const QUALITY_LABELS: Record<number, string> = { 1: 'Restless', 2: 'Light', 3: 'Fair', 4: 'Good', 5: 'Deep and calm' };
/** Minutes between a bedtime and a wake time written as "10:45 PM" style labels. */
export function parseClock(label: string): number | null {
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec((label ?? '').trim());
  if (!m) return null;
  let h = parseInt(m[1], 10) % 12;
  if (/pm/i.test(m[3])) h += 12;
  return h * 60 + parseInt(m[2], 10);
}
export function sleepMinutes(bedtime: string, wakeTime: string): number {
  const b = parseClock(bedtime); const w = parseClock(wakeTime);
  if (b == null || w == null) return 0;
  let diff = w - b; if (diff <= 0) diff += 24 * 60;
  return diff;
}
export function durationLabel(bedtime: string, wakeTime: string): string {
  const mins = sleepMinutes(bedtime, wakeTime);
  if (!mins) return 'Duration unknown';
  const h = Math.floor(mins / 60); const m = mins % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}
/** Readiness score: share of tonight checklist steps done, as a percent. */
export function readinessOf(items: ChecklistItem[]): number {
  if (!items.length) return 0;
  return Math.round((items.filter((i) => i.done).length / items.length) * 100);
}
/** Gentle streak: logged nights counted back from the most recent while quality is at least Fair (3). */
export function streakNights(entries: SleepEntry[]): number {
  let streak = 0;
  for (const e of entries) { if (e.quality >= 3) streak += 1; else break; }
  return streak;
}
export function averageQuality(entries: SleepEntry[]): number {
  if (!entries.length) return 0;
  return Math.round((entries.reduce((s, e) => s + e.quality, 0) / entries.length) * 10) / 10;
}
export function timeLabel(at: number): string {
  const d = new Date(at); const h24 = d.getHours(); const h = h24 % 12 === 0 ? 12 : h24 % 12;
  const m = String(d.getMinutes()).padStart(2, '0');
  return `${h}:${m} ${h24 >= 12 ? 'PM' : 'AM'}`;
}
