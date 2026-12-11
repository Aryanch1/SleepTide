import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Field, GhostButton, HubHeader, PrimaryButton, ScreenShell } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';

export default function ChecklistScreen() {
  const { checklist, addChecklistItem, removeChecklistItem, resetChecklist, toggleChecklistItem } = useApp();
  const { pad, contentMaxWidth } = useResponsive();
  const [label, setLabel] = useState('');
  const [timeLabel, setTimeLabel] = useState('9:30 PM');
  const [note, setNote] = useState<string | null>(null);
  const add = () => {
    if (!label.trim()) { setNote('Write the step first, then tap Add step.'); return; }
    addChecklistItem(label, timeLabel);
    setNote(`Added "${label.trim()}" at ${timeLabel.trim() || '9:30 PM'} — see it at the end of the list below and on Tonight.`);
    setLabel('');
  };
  return (
    <ScreenShell>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
          <HubHeader title="Checklist" />
          <Text style={styles.kicker}>EDIT TONIGHT LIST</Text>
          <Text style={styles.title}>Your wind down steps</Text>
          <Text style={styles.body}>Tick steps here or on Tonight, remove ones that do not fit, and add your own. Changes show on Tonight straight away.</Text>
          <View style={styles.card}>
            {checklist.length === 0 ? <Text style={styles.body}>No steps yet. Add your first calm step below.</Text> : checklist.map((item) => (
              <View key={item.id} style={styles.row}>
                <Pressable onPress={() => toggleChecklistItem(item.id)} accessibilityRole="button" style={{ flex: 1, minHeight: 44, justifyContent: 'center' }}>
                  <Text style={styles.rowLabel}>{item.done ? '✓ ' : '○ '}{item.label}</Text>
                  <Text style={styles.rowTime}>{item.timeLabel}{item.isDemo ? ' · DEMO' : ''}</Text>
                </Pressable>
                <Pressable onPress={() => { removeChecklistItem(item.id); setNote(`Removed "${item.label}" — the list above already updated.`); }} accessibilityRole="button" style={styles.removeBtn}>
                  <Text style={styles.removeText}>Remove</Text>
                </Pressable>
              </View>
            ))}
            <View style={{ height: 10 }} />
            <GhostButton label="Start tonight fresh (untick all)" onPress={() => { resetChecklist(); setNote('All steps unticked — Tonight starts fresh.'); }} />
          </View>
          <View style={styles.card}>
            <Text style={type.subtitle}>Add a step</Text>
            <View style={{ height: 10 }} />
            <Field label="Step" value={label} onChangeText={setLabel} placeholder="For example: herbal tea, no phone" />
            <Field label="Time" value={timeLabel} onChangeText={setTimeLabel} placeholder="9:30 PM" />
            <PrimaryButton label="Add step" onPress={add} />
            {note ? <Text style={styles.note}>{note}</Text> : null}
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
  title: { fontFamily: 'PlayfairDisplay_800ExtraBold', fontSize: 34, lineHeight: 40, color: palette.cream, marginTop: 6 },
  body: { ...type.body, color: palette.body, marginTop: 6, lineHeight: 21 },
  card: { backgroundColor: palette.mistCard, borderRadius: 28, padding: 18, marginTop: 16, ...shadows.card },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: palette.line, paddingVertical: 4 },
  rowLabel: { ...type.bodyStrong, color: palette.ink },
  rowTime: { ...type.caption, color: palette.inkSoft, marginTop: 2 },
  removeBtn: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 6 },
  removeText: { ...type.bodyStrong, color: palette.error },
  note: { ...type.bodyStrong, color: palette.ok, marginTop: 12, lineHeight: 21 },
});
