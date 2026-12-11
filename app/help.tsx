import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GhostButton, GlassCard, HubHeader, ScreenShell } from '@/components/ui';
import { palette, type, useResponsive } from '@/lib/theme';
import { DEMO_NOTE, DISCLAIMER } from '@/lib/types';

const QA = [
  { q: 'How does SleepTide work?', a: 'Follow tonight wind down checklist down the night timeline on Tonight, ticking each step as you go. In the morning, log last night in the Log tab — bedtime, wake time and quality — and watch your gentle streak grow. The Coach offers one short wind down tip for tonight.' },
  { q: 'What is the readiness score?', a: 'The share of tonight checklist steps you have done, as a number out of 100. The moon beside it fills with light as the score rises. It is a gentle guide for your evening, not a grade.' },
  { q: 'What do DEMO and LIVE AI mean?', a: DEMO_NOTE + ' Coach tips are labelled DEMO when they come from the on-device demo coach, and LIVE AI when the hosted service answers. Both look at the same things: checklist progress, the time of day, your bedtime and recent quality.' },
  { q: 'How does the streak work?', a: 'A night counts toward your streak when you log it with a quality of Fair (3) or better. The streak counts back from your most recent logged night.' },
  { q: 'Is this medical advice?', a: DISCLAIMER },
  { q: 'Who can see my nights?', a: 'Your nights stay on your device in this build. When accounts are set up, your data lives under your own account only, and nobody else can read it.' },
  { q: 'Do my Add a night choices carry over?', a: 'No. The Add a night form starts fresh every visit, while your history of logged nights is saved and shown in History and Settings, where you can reuse or clear it at any time.' },
];
export default function HelpScreen() {
  const router = useRouter();
  const { pad, contentMaxWidth } = useResponsive();
  return (<ScreenShell><SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}><HubHeader title="Help" /><Text style={styles.body}>{DISCLAIMER}</Text><View style={{ height: 12 }} />{QA.map((item) => (<View key={item.q} style={{ marginBottom: 12 }}><GlassCard><Text style={type.subtitle}>{item.q}</Text><Text style={styles.body}>{item.a}</Text></GlassCard></View>))}<GhostButton label="Back to Settings" onPress={() => router.replace('/settings')} /></ScrollView></SafeAreaView></ScreenShell>);
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 10, paddingBottom: 32, alignSelf: 'center', width: '100%' },
  body: { ...type.body, color: palette.body, marginTop: 6 },
});
