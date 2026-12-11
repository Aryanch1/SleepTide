import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge, BouncingDots, GlassCard, PrimaryButton, ScreenShell } from '@/components/ui';
import { fetchCoachTip } from '@/lib/ai';
import { useApp } from '@/lib/store';
import { palette, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER, type CoachResult } from '@/lib/types';

export default function CoachScreen() {
  const { checklist, sleepEntries, avgQuality } = useApp();
  const { pad, contentMaxWidth } = useResponsive();
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<CoachResult | null>(null);
  const done = checklist.filter((i) => i.done).length;
  const run = async () => {
    setBusy(true);
    const r = await fetchCoachTip({ checklistDone: done, checklistTotal: checklist.length || 5, bedtime: sleepEntries[0]?.bedtime ?? '10:30 PM', recentQuality: avgQuality, hour: new Date().getHours() });
    setResult(r); setBusy(false);
  };
  return (
    <ScreenShell>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
          <Text style={styles.kicker}>YOUR SLEEP COACH</Text>
          <Text style={styles.title}>A gentle tip for tonight</Text>
          <Text style={styles.body}>The coach looks at tonight checklist ({done} of {checklist.length || 5} steps done), the time of day, your usual bedtime and how recent nights felt, then offers one short wind down tip. Tips from the hosted service are labelled LIVE AI; tips made on this device are labelled DEMO.</Text>
          <View style={{ height: 14 }} />
          {busy ? <BouncingDots /> : <PrimaryButton label={result ? 'Get a fresh tip' : 'Ask the coach'} onPress={() => { void run(); }} />}
          {result ? (
            <View style={{ marginTop: 18 }}>
              <GlassCard>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={type.subtitle}>Your tip</Text>
                  <Badge label={result.source === 'live' ? 'LIVE AI' : 'DEMO'} tone={result.source === 'live' ? 'live' : 'demo'} />
                </View>
                <Text style={styles.tip}>{result.tip}</Text>
              </GlassCard>
            </View>
          ) : (
            <View style={styles.emptyCard}>
              <Text style={type.subtitle}>No tip yet</Text>
              <Text style={styles.body}>Tap Ask the coach and your tip will appear here, in place, with its DEMO or LIVE AI label. While it works you will see three soft bouncing dots, never a frozen screen.</Text>
            </View>
          )}
          <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
        </ScrollView>
      </SafeAreaView>
    </ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  kicker: { ...type.label, color: palette.lavender },
  title: { fontFamily: 'PlayfairDisplay_800ExtraBold', fontSize: 34, lineHeight: 40, color: palette.cream, marginTop: 6 },
  body: { ...type.body, color: palette.body, marginTop: 6, lineHeight: 21 },
  tip: { ...type.body, color: palette.ink, marginTop: 10, fontSize: 17, lineHeight: 25 },
  emptyCard: { backgroundColor: palette.mistCard, borderRadius: 28, padding: 18, marginTop: 18 },
  disclaimer: { ...type.caption, color: palette.inkLight, marginTop: 18, lineHeight: 18 },
});
