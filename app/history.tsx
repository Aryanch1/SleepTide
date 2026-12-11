import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DemoBadge, GhostButton, HubHeader, ScreenShell } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { durationLabel } from '@/lib/types';

export default function HistoryScreen() {
  const { sleepEntries, streak, history, reuseHistory } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  const [note, setNote] = useState<string | null>(null);
  return (
    <ScreenShell>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
          <HubHeader title="History" />
          <Text style={styles.kicker}>PAST NIGHTS AND REUSE</Text>
          <Text style={styles.title}>{streak} night streak</Text>
          <Text style={styles.body}>Your logged nights, and a saved history of nights you can reuse in one tap when an evening repeats itself.</Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Logged nights</Text>
            {sleepEntries.length === 0 ? (
              <Text style={styles.body}>No nights yet. Log one from Tonight or the Log tab and it will appear here.</Text>
            ) : sleepEntries.map((e) => (
              <View key={e.id} style={styles.dayRow}>
                <View style={styles.dayHead}>
                  <Text style={styles.dayLabel}>{e.dateLabel}{e.isDemo ? ' · DEMO' : ''}</Text>
                  <Text style={styles.dayMeta}>{e.bedtime} to {e.wakeTime} · {durationLabel(e.bedtime, e.wakeTime)} · quality {e.quality} of 5</Text>
                </View>
                <View style={styles.barTrack}><View style={[styles.barFill, { width: `${e.quality * 20}%` }]} /></View>
              </View>
            ))}
            {sleepEntries.some((e) => e.isDemo) ? <View style={{ marginTop: 8 }}><DemoBadge /></View> : null}
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Your night history</Text>
            <Text style={styles.body}>Every night you log is saved here for one tap reuse. Reuse adds the same times and quality as a new night, and says so right here.</Text>
            {note ? <Text style={styles.note}>{note}</Text> : null}
            {history.length === 0 ? (
              <Text style={styles.body}>No saved nights yet. Log a night and it will appear here.</Text>
            ) : history.slice(0, 12).map((h) => (
              <Pressable key={h.id} style={styles.histRow} onPress={() => { reuseHistory(h); setNote(`Reused: ${h.title}. It is now at the top of your Log.`); }} accessibilityRole="button">
                <Text style={[styles.body, { flex: 1 }]}>{h.title}</Text>
                <Text style={styles.reuse}>Use again</Text>
              </Pressable>
            ))}
            <View style={{ height: 10 }} />
            <GhostButton label="Manage history in Settings" onPress={() => router.push('/settings')} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  kicker: { ...type.label, color: palette.lavender },
  title: { fontFamily: 'PlayfairDisplay_800ExtraBold', fontSize: 38, lineHeight: 44, color: palette.cream, marginTop: 6 },
  body: { ...type.body, color: palette.body, marginTop: 6, lineHeight: 21 },
  card: { backgroundColor: palette.mistCard, borderRadius: 28, padding: 18, marginTop: 16, ...shadows.card },
  cardTitle: { ...type.subtitle, color: palette.ink, marginBottom: 6 },
  dayRow: { marginTop: 12 },
  dayHead: { gap: 2 },
  dayLabel: { ...type.bodyStrong, color: palette.ink },
  dayMeta: { ...type.caption, color: palette.inkSoft },
  barTrack: { height: 12, borderRadius: 6, backgroundColor: palette.surfaceSoft, marginTop: 7, overflow: 'hidden' },
  barFill: { height: 12, borderRadius: 6, backgroundColor: palette.lavender },
  note: { ...type.bodyStrong, color: palette.ok, marginTop: 10, lineHeight: 21 },
  histRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10, minHeight: 44 },
  reuse: { ...type.bodyStrong, color: palette.lavender },
});
