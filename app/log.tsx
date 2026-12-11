import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DemoBadge, FadeIn, GhostButton, PrimaryButton, ScreenShell } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { durationLabel, QUALITY_LABELS, type SleepEntry } from '@/lib/types';

function NightRow({ entry }: { entry: SleepEntry }) {
  const { removeSleepEntry } = useApp();
  const [removed, setRemoved] = useState(false);
  if (removed) return <Text style={styles.removedNote}>Removed {entry.dateLabel.toLowerCase()} — the streak and averages above already updated.</Text>;
  return (
    <View style={styles.nightCard}>
      <View style={styles.nightHead}>
        <Text style={styles.nightTitle}>{entry.dateLabel}{entry.isDemo ? ' · DEMO' : ''}</Text>
        <Text style={styles.nightQuality}>{'☾'.repeat(entry.quality)} {QUALITY_LABELS[entry.quality]}</Text>
      </View>
      <Text style={styles.body}>{entry.bedtime} to {entry.wakeTime} · {durationLabel(entry.bedtime, entry.wakeTime)}</Text>
      {entry.note ? <Text style={styles.body}>{entry.note}</Text> : null}
      <Pressable onPress={() => { removeSleepEntry(entry.id); setRemoved(true); }} accessibilityRole="button" style={styles.removeBtn}>
        <Text style={styles.removeText}>Remove this night</Text>
      </Pressable>
    </View>
  );
}
export default function LogScreen() {
  const { sleepEntries, streak, avgQuality, showDemoData } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  return (
    <ScreenShell>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
          <Text style={styles.kicker}>YOUR SLEEP LOG</Text>
          <Text style={styles.title}>{streak} night streak</Text>
          <Text style={styles.body}>A night counts toward your gentle streak when its quality is Fair or better. Average quality so far: {avgQuality ? `${avgQuality} of 5` : 'no nights yet'}.</Text>
          {showDemoData ? <View style={{ marginTop: 8 }}><DemoBadge /></View> : null}
          <View style={{ height: 14 }} />
          <PrimaryButton label="Add a night" onPress={() => router.push('/add')} />
          {sleepEntries.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={type.subtitle}>No nights logged yet</Text>
              <Text style={styles.body}>Add last night with the button above — bedtime, wake time and how it felt — and your log and streak will start here.</Text>
            </View>
          ) : sleepEntries.map((e, i) => (<FadeIn key={e.id} index={i}><NightRow entry={e} /></FadeIn>))}
          <View style={{ height: 14 }} />
          <GhostButton label="See history and reuse a night" onPress={() => router.push('/history')} />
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
  nightCard: { backgroundColor: palette.mistCard, borderRadius: 28, padding: 18, marginTop: 14, ...shadows.card },
  nightHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  nightTitle: { ...type.bodyStrong, color: palette.ink },
  nightQuality: { ...type.caption, color: palette.peach },
  removeBtn: { minHeight: 44, justifyContent: 'center', marginTop: 4 },
  removeText: { ...type.bodyStrong, color: palette.error },
  removedNote: { ...type.body, color: palette.inkLight, marginTop: 14, lineHeight: 21 },
  emptyCard: { backgroundColor: palette.mistCard, borderRadius: 28, padding: 18, marginTop: 16 },
});
