import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { firebaseConfigured } from './config';
import { seedChecklist, seedSleepEntries } from './data';
import { auth, db, createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut as firebaseSignOut, updateProfile, type User } from './firebase';
import { doc, getDoc, setDoc, serverTimestamp } from './firebase';
import { signInWithGoogle } from './google';
import { averageQuality, readinessOf, streakNights, type ChecklistItem, type HistoryEntry, type SleepEntry } from './types';

const CHECKLIST_KEY = 'sleeptide:checklist:v1';
const SLEEP_KEY = 'sleeptide:sleep:v1';
const HISTORY_KEY = 'sleeptide:history:v1';
const SEEDED_KEY = 'sleeptide:seeded:v1';
const HISTORY_LIMIT = 40;
export interface AuthUser { uid: string; name: string | null; email: string | null; photo: string | null; provider: string | null; }
export interface AppState {
  checklist: ChecklistItem[];
  sleepEntries: SleepEntry[];
  readiness: number;
  streak: number;
  avgQuality: number;
  history: HistoryEntry[]; showDemoData: boolean;
  user: AuthUser | null; authReady: boolean; guest: boolean;
  signIn: () => Promise<void>; signInWithEmail: (e: string, p: string) => Promise<void>;
  signUpWithEmail: (n: string, e: string, p: string) => Promise<void>;
  updateDisplayName: (n: string) => Promise<void>; setAvatarData: (d: string) => Promise<void>;
  sendPasswordReset: () => Promise<void>; resetPasswordForEmail: (e: string) => Promise<void>;
  signOut: () => Promise<void>; continueAsGuest: () => void;
  toggleChecklistItem: (id: string) => void;
  addChecklistItem: (label: string, timeLabel: string) => void;
  removeChecklistItem: (id: string) => void;
  resetChecklist: () => void;
  addSleepEntry: (bedtime: string, wakeTime: string, quality: number, note: string) => SleepEntry;
  removeSleepEntry: (id: string) => void;
  reuseHistory: (entry: HistoryEntry) => void;
  recordHistory: (title: string, refId: string | null) => void; clearHistory: () => void; clearDemoData: () => void;
}
const AppContext = createContext<AppState | null>(null);
function loadJson<T>(raw: string | null): T | null { if (!raw) return null; try { return JSON.parse(raw) as T; } catch { return null; } }
function uid(prefix: string): string { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`; }
async function upsertProfile(u: User): Promise<void> {
  if (!firebaseConfigured) return;
  try { const ref = doc(db, 'users', u.uid); const snap = await getDoc(ref); const base = { displayName: u.displayName ?? '', email: u.email ?? '', photoURL: u.photoURL ?? '', lastLoginAt: serverTimestamp() }; if (!snap.exists()) await setDoc(ref, { ...base, createdAt: serverTimestamp() }); else await setDoc(ref, base, { merge: true }); } catch { /* best effort */ }
}
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [sleepEntries, setSleepEntries] = useState<SleepEntry[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [guest, setGuest] = useState(false);
  const loadedRef = useRef(false); const histLoadedRef = useRef(false);
  useEffect(() => { void (async () => {
    const [cRaw, sRaw, hRaw, seeded] = await Promise.all([AsyncStorage.getItem(CHECKLIST_KEY), AsyncStorage.getItem(SLEEP_KEY), AsyncStorage.getItem(HISTORY_KEY), AsyncStorage.getItem(SEEDED_KEY)]);
    const c = loadJson<ChecklistItem[]>(cRaw);
    if (c && c.length > 0) setChecklist(c); else if (!seeded) { setChecklist(seedChecklist()); await AsyncStorage.setItem(SEEDED_KEY, '1'); }
    const s = loadJson<SleepEntry[]>(sRaw);
    if (s && s.length > 0) setSleepEntries(s); else if (!seeded) setSleepEntries(seedSleepEntries());
    loadedRef.current = true; setHistory(loadJson<HistoryEntry[]>(hRaw) ?? []); histLoadedRef.current = true;
  })(); }, []);
  useEffect(() => { if (loadedRef.current) AsyncStorage.setItem(CHECKLIST_KEY, JSON.stringify(checklist)).catch(() => undefined); }, [checklist]);
  useEffect(() => { if (loadedRef.current) AsyncStorage.setItem(SLEEP_KEY, JSON.stringify(sleepEntries)).catch(() => undefined); }, [sleepEntries]);
  useEffect(() => { if (!histLoadedRef.current) return; AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history)).catch(() => undefined); }, [history]);
  useEffect(() => {
    let alive = true; void auth.authStateReady().then(() => { if (alive) setAuthReady(true); });
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) { setUser(null); return; }
      setUser({ uid: u.uid, name: u.displayName, email: u.email, photo: u.photoURL, provider: u.providerData[0]?.providerId ?? null }); void upsertProfile(u);
      if (!firebaseConfigured) return;
      void (async () => { try { const snap = await getDoc(doc(db, 'users', u.uid)); if (snap.exists()) { const d = snap.data(); setUser((prev) => (prev && prev.uid === u.uid ? { ...prev, name: (d.displayName as string) || prev.name, photo: (d.photoData as string) || prev.photo } : prev)); } } catch { /* keep */ } })();
    });
    return () => { alive = false; unsub(); };
  }, []);
  const readiness = useMemo(() => readinessOf(checklist), [checklist]);
  const streak = useMemo(() => streakNights(sleepEntries), [sleepEntries]);
  const avgQuality = useMemo(() => averageQuality(sleepEntries), [sleepEntries]);
  const showDemoData = useMemo(() => checklist.some((i) => i.isDemo) || sleepEntries.some((e) => e.isDemo), [checklist, sleepEntries]);
  const signIn = useCallback(async () => { await signInWithGoogle(); }, []);
  const signInWithEmail = useCallback(async (e: string, p: string) => { await signInWithEmailAndPassword(auth, e.trim(), p); }, []);
  const signUpWithEmail = useCallback(async (n: string, e: string, p: string) => { const cred = await createUserWithEmailAndPassword(auth, e.trim(), p); const clean = n.trim(); if (clean) { await updateProfile(cred.user, { displayName: clean }); setUser({ uid: cred.user.uid, name: clean, email: cred.user.email, photo: null, provider: 'password' }); } }, []);
  const updateDisplayName = useCallback(async (n: string) => { const cu = auth.currentUser; if (!cu) return; const clean = n.trim(); await updateProfile(cu, { displayName: clean }); if (firebaseConfigured) await setDoc(doc(db, 'users', cu.uid), { displayName: clean }, { merge: true }); setUser((prev) => (prev ? { ...prev, name: clean } : prev)); }, []);
  const setAvatarData = useCallback(async (d: string) => { const cu = auth.currentUser; if (!cu) return; if (firebaseConfigured) await setDoc(doc(db, 'users', cu.uid), { photoData: d }, { merge: true }); setUser((prev) => (prev ? { ...prev, photo: d } : prev)); }, []);
  const sendPasswordReset = useCallback(async () => { const cu = auth.currentUser; if (!cu?.email) return; await sendPasswordResetEmail(auth, cu.email); }, []);
  const resetPasswordForEmail = useCallback(async (e: string) => { await sendPasswordResetEmail(auth, e.trim()); }, []);
  const signOut = useCallback(async () => { await firebaseSignOut(auth); setGuest(false); }, []);
  const continueAsGuest = useCallback(() => { setGuest(true); }, []);
  const recordHistory = useCallback((title: string, refId: string | null) => { setHistory((prev) => [{ id: uid('h'), at: Date.now(), title, refId, bedtime: null, wakeTime: null, quality: null }, ...prev].slice(0, HISTORY_LIMIT)); }, []);
  const clearHistory = useCallback(() => setHistory([]), []);
  const toggleChecklistItem = useCallback((id: string) => { setChecklist((prev) => prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i))); }, []);
  const addChecklistItem = useCallback((label: string, timeLabel: string) => { setChecklist((prev) => [...prev, { id: uid('step'), label: label.trim(), timeLabel: timeLabel.trim() || '9:30 PM', done: false, isDemo: false }]); }, []);
  const removeChecklistItem = useCallback((id: string) => { setChecklist((prev) => prev.filter((i) => i.id !== id)); }, []);
  const resetChecklist = useCallback(() => { setChecklist((prev) => prev.map((i) => ({ ...i, done: false }))); }, []);
  const addSleepEntry = useCallback((bedtime: string, wakeTime: string, quality: number, note: string): SleepEntry => {
    const entry: SleepEntry = { id: uid('night'), dateLabel: 'Last night', bedtime: bedtime.trim(), wakeTime: wakeTime.trim(), quality: Math.max(1, Math.min(5, Math.round(quality))), note: note.trim(), isDemo: false, at: Date.now() };
    setSleepEntries((prev) => [entry, ...prev]);
    setHistory((prev) => [{ id: uid('h'), at: entry.at, title: `Slept ${entry.bedtime} to ${entry.wakeTime} · quality ${entry.quality} of 5`, refId: entry.id, bedtime: entry.bedtime, wakeTime: entry.wakeTime, quality: entry.quality }, ...prev].slice(0, HISTORY_LIMIT));
    return entry;
  }, []);
  const removeSleepEntry = useCallback((id: string) => { setSleepEntries((prev) => prev.filter((e) => e.id !== id)); }, []);
  const reuseHistory = useCallback((entry: HistoryEntry) => {
    if (entry.bedtime && entry.wakeTime && entry.quality) addSleepEntry(entry.bedtime, entry.wakeTime, entry.quality, '');
  }, [addSleepEntry]);
  const clearDemoData = useCallback(() => { setChecklist((prev) => prev.filter((i) => !i.isDemo)); setSleepEntries((prev) => prev.filter((e) => !e.isDemo)); }, []);
  const value: AppState = { checklist, sleepEntries, readiness, streak, avgQuality, history, showDemoData, user, authReady, guest, signIn, signInWithEmail, signUpWithEmail, updateDisplayName, setAvatarData, sendPasswordReset, resetPasswordForEmail, signOut, continueAsGuest, toggleChecklistItem, addChecklistItem, removeChecklistItem, resetChecklist, addSleepEntry, removeSleepEntry, reuseHistory, recordHistory, clearHistory, clearDemoData };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp(): AppState { const ctx = useContext(AppContext); if (!ctx) throw new Error('useApp must be used inside AppProvider'); return ctx; }
