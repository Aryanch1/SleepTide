import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { DemoBadge, FadeIn, GhostButton, MoonRefresh, PrimaryButton, ScreenShell } from '@/components/ui';
import { buildDemoTip } from '@/lib/demoCoach';
import { MoonMark } from '@/lib/icons';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER, type ChecklistItem } from '@/lib/types';

function TimelineRow({ item, last }: { item: ChecklistItem; last: boolean }) {
  const { toggleChecklistItem } = useApp();
  return (
    <View style={styles.tlRow}>
      <View style={styles.tlDotWrap}>
        <Pressable onPress={() => { void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); toggleChecklistItem(item.id); }} accessibilityRole="button" accessibilityLabel={`${item.done ? 'Untick' : 'Tick'} ${item.label}`} style={[styles.tlDot, item.done && styles.tlDotDone]}>
          <Text style={styles.tlTick}>{item.done ? '✓' : ''}</Text>
        </Pressable>
        {!last ? <View style={styles.tlLine} /> : null}
      </View>
      <View style={{ flex: 1, paddingBottom: 18 }}>
        <Text style={[styles.tlLabel, item.done && styles.tlLabelDone]}>{item.label}{item.isDemo ? '  · DEMO' : ''}</Text>
        <Text style={styles.tlTime}>{item.timeLabel}{item.done ? ' · done — tap the moon dot to undo' : ' · tap the moon dot when done'}</Text>
      </View>
    </View>
  );
}

export default function TonightScreen() {
  const { checklist, readiness, streak, sleepEntries, showDemoData, avgQuality } = useApp();
  const router = useRouter();
  const { pad, contentMaxWidth, twoPane } = useResponsive();
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 900); };
  const doneCount = checklist.filter((i) => i.done).length;
  const hour = new Date().getHours();
  const greeting = hour >= 17 || hour < 4 ? 'Good night' : hour < 12 ? 'Good morning' : 'Good evening';
  const tip = buildDemoTip({ checklistDone: doneCount, checklistTotal: checklist.length || 5, bedtime: '10:30 PM', recentQuality: avgQuality, hour });
  const moonPhase = readiness >= 100 ? 'Full moon — every step done' : readiness >= 60 ? 'Waxing moon — nearly there' : readiness >= 30 ? 'Half moon — under way' : 'New moon — just beginning';
  const timeline = (
    <View style={styles.card}>
      <View style={styles.cardHead}>
        <Text style={styles.cardTitle}>Tonight, step by step</Text>
        <Text style={styles.cardCount}>{doneCount} of {checklist.length}</Text>
      </View>
      {checklist.length === 0 ? (
        <Text style={styles.body}>Your wind down list is empty. Add your own calm steps and tonight will flow down this timeline.</Text>
      ) : checklist.map((item, i) => (<TimelineRow key={item.id} item={item} last={i === checklist.length - 1} />))}
      <GhostButton label="Edit the checklist" onPress={() => router.push('/checklist')} />
    </View>
  );
  const coachCard = (
    <View style={styles.card}>
      <View style={styles.cardHead}>
        <Text style={styles.cardTitle}>Coach, gently</Text>
        <DemoBadge />
      </View>
      <Text style={styles.body}>{tip.tip}</Text>
      <View style={{ height: 12 }} />
      <GhostButton label="Open the coach" onPress={() => router.push('/coach')} />
      <Text style={styles.finePrint}>{DISCLAIMER}</Text>
    </View>
  );
  return (
    <ScreenShell>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={palette.lavender} />}
          contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
          <FadeIn index={0}>
            <View style={styles.heroRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.kicker}>SLEEPTIDE · TONIGHT</Text>
                <Text style={styles.heroTitle}>{greeting}.</Text>
                <Text style={styles.heroSub}>{moonPhase}</Text>
                <Text style={styles.heroSub}>Streak: {streak} {streak === 1 ? 'calm night' : 'calm nights'} · {sleepEntries.length} nights logged</Text>
                {showDemoData ? <View style={{ marginTop: 8 }}><DemoBadge /></View> : null}
              </View>
              <MoonRefresh active={refreshing} onPress={onRefresh} />
            </View>
          </FadeIn>
          <FadeIn index={1}>
            <View style={styles.scoreRow}>
              <MoonMark size={92} fill={readiness / 100} />
              <View style={{ flex: 1 }}>
                <Text style={styles.scoreNumber}>{readiness}</Text>
                <Text style={styles.scoreLabel}>tonight readiness score — the moon fills as your checklist is done</Text>
              </View>
            </View>
          </FadeIn>
          <FadeIn index={2}>
            <PrimaryButton label="Log last night" onPress={() => router.push('/add')} />
          </FadeIn>
          {twoPane ? (
            <View style={styles.twoPane}><View style={styles.pane}>{timeline}</View><View style={styles.pane}>{coachCard}</View></View>
          ) : (<>{timeline}{coachCard}</>)}
          <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
        </ScrollView>
      </SafeAreaView>
    </ScreenShell>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 8, paddingBottom: 28, alignSelf: 'center', width: '100%' },
  heroRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  kicker: { ...type.label, color: palette.lavender },
  heroTitle: { fontFamily: 'PlayfairDisplay_800ExtraBold', fontSize: 42, lineHeight: 48, color: palette.cream, marginTop: 6 },
  heroSub: { ...type.body, color: palette.body, marginTop: 4 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 18, marginTop: 16, backgroundColor: palette.mistCard, borderRadius: 28, padding: 18, ...shadows.card },
  scoreNumber: { fontFamily: 'PlayfairDisplay_800ExtraBold', fontSize: 56, lineHeight: 62, color: palette.cream },
  scoreLabel: { ...type.caption, color: palette.inkSoft, lineHeight: 17 },
  twoPane: { flexDirection: 'row', gap: 14, alignItems: 'flex-start' },
  pane: { flex: 1 },
  card: { backgroundColor: palette.mistCard, borderRadius: 28, padding: 18, marginTop: 16, ...shadows.card },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  cardTitle: { ...type.subtitle, color: palette.ink },
  cardCount: { ...type.caption, color: palette.lavender },
  body: { ...type.body, color: palette.body, marginTop: 4, lineHeight: 21 },
  finePrint: { ...type.caption, color: palette.inkLight, marginTop: 12, lineHeight: 17 },
  tlRow: { flexDirection: 'row', gap: 14 },
  tlDotWrap: { alignItems: 'center', width: 30 },
  tlDot: { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: palette.lavender, backgroundColor: palette.surface, alignItems: 'center', justifyContent: 'center' },
  tlDotDone: { backgroundColor: palette.lavender },
  tlTick: { color: '#171233', fontSize: 15, fontWeight: '800' },
  tlLine: { flex: 1, width: 3, borderRadius: 2, backgroundColor: palette.lavenderSoft, marginTop: 4 },
  tlLabel: { ...type.bodyStrong, color: palette.ink, lineHeight: 21 },
  tlLabelDone: { color: palette.inkSoft },
  tlTime: { ...type.caption, color: palette.inkSoft, marginTop: 3 },
  disclaimer: { ...type.caption, color: palette.inkLight, marginTop: 18, lineHeight: 18 },
});
