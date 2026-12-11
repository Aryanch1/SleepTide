import type { ChecklistItem, SleepEntry } from './types';
/** Seeded demo data, clearly labelled DEMO in the app and clearable in Settings: a sample tonight checklist and 3 logged nights. */
export function seedChecklist(): ChecklistItem[] {
  return [
    { id: 'demo-c1', label: 'Dim the lights and lower the screens', timeLabel: '9:00 PM', done: true, isDemo: true },
    { id: 'demo-c2', label: 'Warm shower or wash up', timeLabel: '9:20 PM', done: true, isDemo: true },
    { id: 'demo-c3', label: 'Lay out clothes for tomorrow', timeLabel: '9:35 PM', done: false, isDemo: true },
    { id: 'demo-c4', label: 'Read a few calm pages', timeLabel: '9:50 PM', done: false, isDemo: true },
    { id: 'demo-c5', label: 'Lights out, phone on silent', timeLabel: '10:15 PM', done: false, isDemo: true },
  ];
}
export function seedSleepEntries(): SleepEntry[] {
  const now = Date.now(); const day = 24 * 60 * 60 * 1000;
  return [
    { id: 'demo-s1', dateLabel: 'Last night', bedtime: '10:40 PM', wakeTime: '6:50 AM', quality: 4, note: 'Woke once, settled back quickly.', isDemo: true, at: now - day },
    { id: 'demo-s2', dateLabel: '2 nights ago', bedtime: '11:05 PM', wakeTime: '7:10 AM', quality: 3, note: 'Late screen time before bed.', isDemo: true, at: now - 2 * day },
    { id: 'demo-s3', dateLabel: '3 nights ago', bedtime: '10:25 PM', wakeTime: '6:40 AM', quality: 5, note: 'Full checklist done, calm evening.', isDemo: true, at: now - 3 * day },
  ];
}
