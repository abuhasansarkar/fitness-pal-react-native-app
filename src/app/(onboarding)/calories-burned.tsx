import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

const PRESETS = [
  { value: 150, label: '150 cal', sub: 'Light walk', emoji: '🚶' },
  { value: 300, label: '300 cal', sub: 'Moderate workout', emoji: '🏃', recommended: true },
  { value: 500, label: '500 cal', sub: 'Intense session', emoji: '🔥' },
  { value: 700, label: '700 cal', sub: 'Athlete level', emoji: '⚡' },
];

export default function CaloriesBurnedScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;

  return (
    <OnboardingShell step={13} totalSteps={22}>
      <StepTitle title="Daily calories burned goal" subtitle="How many calories do you aim to burn through exercise each day?" />

      <View style={styles.container}>
        {/* Ring display */}
        <View style={styles.ringWrap}>
          <View style={[styles.ring, { borderColor: Colors.primary }]}>
            <Text style={[styles.ringValue, { color: text }]}>{data.caloriesBurnedGoal}</Text>
            <Text style={[styles.ringUnit, { color: sub }]}>cal / day</Text>
          </View>
        </View>

        {/* Stepper */}
        <View style={styles.stepper}>
          <TouchableOpacity
            onPress={() => set({ caloriesBurnedGoal: Math.max(50, data.caloriesBurnedGoal - 50) })}
            style={[styles.stepBtn, { backgroundColor: surface, borderColor: border }]}
          >
            <Text style={[styles.stepBtnLabel, { color: text }]}>−</Text>
          </TouchableOpacity>
          <View style={[styles.stepTrack, { backgroundColor: isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated }]}>
            <View style={[styles.stepFill, { width: `${(data.caloriesBurnedGoal / 1000) * 100}%` }]} />
          </View>
          <TouchableOpacity
            onPress={() => set({ caloriesBurnedGoal: Math.min(1000, data.caloriesBurnedGoal + 50) })}
            style={[styles.stepBtn, { backgroundColor: Colors.primary }]}
          >
            <Text style={styles.stepBtnLabelWhite}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Presets */}
        <View style={styles.presets}>
          {PRESETS.map((p) => (
            <TouchableOpacity
              key={p.value}
              onPress={() => set({ caloriesBurnedGoal: p.value })}
              activeOpacity={0.8}
              style={[styles.preset, {
                backgroundColor: data.caloriesBurnedGoal === p.value ? 'rgba(124,92,255,0.15)' : surface,
                borderColor: data.caloriesBurnedGoal === p.value ? Colors.primary : border,
              }]}
            >
              <Text style={styles.presetEmoji}>{p.emoji}</Text>
              <Text style={[styles.presetLabel, { color: text }]}>{p.label}</Text>
              <Text style={[styles.presetSub, { color: sub }]}>{p.sub}</Text>
              {p.recommended && <View style={styles.recBadge}><Text style={styles.recText}>Best</Text></View>}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={() => router.push('/(onboarding)/rollover')} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, gap: 20 },
  ringWrap: { alignItems: 'center' },
  ring: { width: 140, height: 140, borderRadius: 70, borderWidth: 4, alignItems: 'center', justifyContent: 'center', gap: 2 },
  ringValue: { fontSize: 36, fontWeight: '700', letterSpacing: -1 },
  ringUnit: { fontSize: 13 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepBtn: { width: 48, height: 48, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  stepBtnLabel: { fontSize: 24, fontWeight: '300' },
  stepBtnLabelWhite: { fontSize: 24, fontWeight: '300', color: '#fff' },
  stepTrack: { flex: 1, height: 8, borderRadius: 4, overflow: 'hidden' },
  stepFill: { height: '100%', borderRadius: 4, backgroundColor: Colors.primary },
  presets: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  preset: { width: '47%', padding: 14, borderRadius: 14, borderWidth: 1.5, alignItems: 'center', gap: 4, position: 'relative' },
  presetEmoji: { fontSize: 22 },
  presetLabel: { fontSize: 14, fontWeight: '700' },
  presetSub: { fontSize: 11, textAlign: 'center' },
  recBadge: { position: 'absolute', top: 8, right: 8, backgroundColor: Colors.secondary, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  recText: { color: '#fff', fontSize: 9, fontWeight: '700' },
  btnWrap: { paddingHorizontal: 24, paddingBottom: 24 },
});
