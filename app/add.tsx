import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Chip, Field, HubHeader, PrimaryButton, ScreenShell } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, type, useResponsive } from '@/lib/theme';
import { durationLabel, QUALITY_LABELS } from '@/lib/types';

const BEDTIMES = ['9:30 PM', '10:00 PM', '10:30 PM', '10:45 PM', '11:00 PM', '11:30 PM', '12:00 AM'];
const WAKES = ['5:30 AM', '6:00 AM', '6:30 AM', '6:50 AM', '7:00 AM', '7:30 AM', '8:00 AM'];
export default function AddNightScreen() {
  const { addSleepEntry } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  // Selections start fresh every visit: nothing here is read from a saved draft.
  const [bedtime, setBedtime] = useState('10:30 PM');
  const [wakeTime, setWakeTime] = useState('6:50 AM');
  const [quality, setQuality] = useState(4);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState<string | null>(null);
  const add = () => {
    addSleepEntry(bedtime, wakeTime, quality, note);
    setAdded(`Logged: ${bedtime} to ${wakeTime} (${durationLabel(bedtime, wakeTime)}), quality ${quality} of 5 — ${QUALITY_LABELS[quality]}. Find it at the top of your Log.`);
  };
  return (
    <ScreenShell>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
          <HubHeader title="Add a night" />
          <Text style={styles.kicker}>HOW WAS LAST NIGHT?</Text>
          <Text style={styles.title}>One calm night</Text>
          <Text style={styles.body}>Pick when you went to bed and when you woke, and how the night felt. The confirmation appears right here.</Text>
          <View style={{ height: 14 }} />
          <Text style={styles.fieldLabel}>BEDTIME</Text>
          <View style={styles.chipRow}>{BEDTIMES.map((t) => (<Chip key={t} label={t} selected={bedtime === t} onPress={() => { setBedtime(t); setAdded(null); }} />))}</View>
          <Text style={styles.fieldLabel}>WAKE TIME</Text>
          <View style={styles.chipRow}>{WAKES.map((t) => (<Chip key={t} label={t} selected={wakeTime === t} onPress={() => { setWakeTime(t); setAdded(null); }} />))}</View>
          <Text style={styles.fieldLabel}>QUALITY — {QUALITY_LABELS[quality].toUpperCase()}</Text>
          <View style={styles.chipRow}>{[1, 2, 3, 4, 5].map((q) => (<Chip key={q} label={`${q}`} selected={quality === q} onPress={() => { setQuality(q); setAdded(null); }} />))}</View>
          <Field label="A short note (optional)" value={note} onChangeText={(t) => { setNote(t); setAdded(null); }} placeholder="For example: read before bed, felt calm" />
          <Text style={styles.body}>That is {durationLabel(bedtime, wakeTime)} in bed.</Text>
          <View style={{ height: 10 }} />
          {added ? (
            <>
              <Text style={styles.added}>{added}</Text>
              <View style={{ marginTop: 12 }}><PrimaryButton label="See the log" onPress={() => router.push('/log')} /></View>
              <View style={{ marginTop: 10 }}><PrimaryButton label="Add another night" onPress={() => setAdded(null)} /></View>
            </>
          ) : (
            <PrimaryButton label="Save this night" onPress={add} />
          )}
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
  fieldLabel: { ...type.label, color: palette.inkSoft, marginBottom: 8, marginTop: 6 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  added: { ...type.bodyStrong, color: palette.ok, lineHeight: 22 },
});
