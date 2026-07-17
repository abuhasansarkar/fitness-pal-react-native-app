import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

const { width } = Dimensions.get('window');

const BARS = [
  { label: 'Lost weight', pct: 0.82, color: Colors.primary },
  { label: 'More energy', pct: 0.74, color: Colors.secondary },
  { label: 'Better habits', pct: 0.91, color: '#FF6B9D' },
  { label: 'Hit goals', pct: 0.68, color: '#FFB347' },
];

export default function TriedTrackingScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;
  const trackBg = isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated;

  return (
    <OnboardingShell step={4} totalSteps={22} scrollable>
      <StepTitle title="Have you tried calorie tracking before?" subtitle="No judgment — this helps us personalize your experience." />

      <View style={styles.options}>
        {[
          { value: true, label: 'Yes, I have', emoji: '✅' },
          { value: false, label: 'No, first time', emoji: '🆕' },
        ].map((o) => (
          <TouchableOpacity
            key={String(o.value)}
            onPress={() => set({ triedCalorieTracking: o.value })}
            activeOpacity={0.8}
            style={[styles.optCard, {
              backgroundColor: data.triedCalorieTracking === o.value ? 'rgba(124,92,255,0.15)' : surface,
              borderColor: data.triedCalorieTracking === o.value ? Colors.primary : border,
            }]}
          >
            <Text style={styles.optEmoji}>{o.emoji}</Text>
            <Text style={[styles.optLabel, { color: text }]}>{o.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Social proof chart */}
      <View style={[styles.chartCard, { backgroundColor: surface, borderColor: border }]}>
        <Text style={[styles.chartTitle, { color: text }]}>People who track with AI see:</Text>
        <View style={styles.bars}>
          {BARS.map((b) => (
            <View key={b.label} style={styles.barRow}>
              <Text style={[styles.barLabel, { color: sub }]}>{b.label}</Text>
              <View style={[styles.barTrack, { backgroundColor: trackBg }]}>
                <View style={[styles.barFill, { width: `${b.pct * 100}%`, backgroundColor: b.color }]} />
              </View>
              <Text style={[styles.barPct, { color: text }]}>{Math.round(b.pct * 100)}%</Text>
            </View>
          ))}
        </View>
        <Text style={[styles.chartSub, { color: sub }]}>Based on 50,000+ FitnessPal AI users</Text>
      </View>

      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={() => router.push('/(onboarding)/height')} disabled={data.triedCalorieTracking === null} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  options: { flexDirection: 'row', paddingHorizontal: 24, gap: 12, marginBottom: 20 },
  optCard: { flex: 1, padding: 20, borderRadius: 16, borderWidth: 1.5, alignItems: 'center', gap: 8 },
  optEmoji: { fontSize: 28 },
  optLabel: { fontSize: 14, fontWeight: '600', textAlign: 'center' },
  chartCard: { marginHorizontal: 24, padding: 20, borderRadius: 20, borderWidth: 1, gap: 16 },
  chartTitle: { fontSize: 15, fontWeight: '700' },
  bars: { gap: 12 },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  barLabel: { width: 90, fontSize: 12 },
  barTrack: { flex: 1, height: 8, borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 4 },
  barPct: { width: 36, fontSize: 12, fontWeight: '700', textAlign: 'right' },
  chartSub: { fontSize: 11, textAlign: 'center' },
  btnWrap: { paddingHorizontal: 24, paddingTop: 24 },
});
