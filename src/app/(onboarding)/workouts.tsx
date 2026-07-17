import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

const LEVELS = [
  { value: 0, label: 'None', sub: 'I don\'t exercise', emoji: '🛋️' },
  { value: 1, label: '1 day', sub: 'Light activity', emoji: '🚶' },
  { value: 2, label: '2 days', sub: 'Getting started', emoji: '🏃' },
  { value: 3, label: '3 days', sub: 'Moderate', emoji: '💪' },
  { value: 4, label: '4 days', sub: 'Active', emoji: '🏋️' },
  { value: 5, label: '5 days', sub: 'Very active', emoji: '🔥' },
  { value: 6, label: '6+ days', sub: 'Athlete level', emoji: '⚡' },
];

export default function WorkoutsScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';

  return (
    <OnboardingShell step={2} totalSteps={22} scrollable>
      <StepTitle title="How many days do you work out per week?" subtitle="Be honest — we'll build a realistic plan for you." />
      <View style={styles.grid}>
        {LEVELS.map((l) => {
          const selected = data.workoutsPerWeek === l.value;
          return (
            <TouchableOpacity
              key={l.value}
              onPress={() => set({ workoutsPerWeek: l.value })}
              activeOpacity={0.8}
              style={[styles.card, {
                backgroundColor: selected ? 'rgba(124,92,255,0.15)' : isDark ? Colors.dark.surface : Colors.light.surface,
                borderColor: selected ? Colors.primary : isDark ? Colors.dark.border : Colors.light.border,
              }]}
            >
              <Text style={styles.emoji}>{l.emoji}</Text>
              <Text style={[styles.label, { color: isDark ? Colors.dark.text : Colors.light.text }]}>{l.label}</Text>
              <Text style={[styles.sub, { color: isDark ? Colors.dark.textSecondary : Colors.light.textSecondary }]}>{l.sub}</Text>
              {selected && <View style={styles.selectedDot} />}
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={() => router.push('/(onboarding)/hear-about')} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 24, gap: 12 },
  card: {
    width: '47%', padding: 16, borderRadius: 16, borderWidth: 1.5,
    alignItems: 'center', gap: 4, position: 'relative',
  },
  emoji: { fontSize: 28 },
  label: { fontSize: 15, fontWeight: '700' },
  sub: { fontSize: 11, textAlign: 'center' },
  selectedDot: {
    position: 'absolute', top: 10, right: 10,
    width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary,
  },
  btnWrap: { paddingHorizontal: 24, paddingTop: 24 },
});
