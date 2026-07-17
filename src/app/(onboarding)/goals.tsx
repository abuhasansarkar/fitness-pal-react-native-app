import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { SelectCard } from '../../components/ui/SelectCard';
import { useOnboardingStore, Goal } from '../../store/onboarding.store';

const GOALS: { value: Goal; label: string; emoji: string; sub: string }[] = [
  { value: 'lose_weight', label: 'Lose Weight', emoji: '⚖️', sub: 'Reduce body fat sustainably' },
  { value: 'maintain', label: 'Maintain Weight', emoji: '🎯', sub: 'Stay at my current weight' },
  { value: 'gain_muscle', label: 'Build Muscle', emoji: '💪', sub: 'Increase lean muscle mass' },
  { value: 'improve_health', label: 'Improve Health', emoji: '❤️', sub: 'Better overall wellness' },
  { value: 'boost_energy', label: 'Boost Energy', emoji: '⚡', sub: 'Feel more energized daily' },
];

export default function GoalsScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();

  const toggle = (g: Goal) => {
    const current = data.goals;
    const next = current.includes(g) ? current.filter((x) => x !== g) : [...current, g];
    set({ goals: next });
  };

  return (
    <OnboardingShell step={9} totalSteps={22} scrollable>
      <StepTitle title="What are your goals?" subtitle="Select all that apply — we'll prioritize your top goal." />
      <View style={styles.list}>
        {GOALS.map((g) => (
          <SelectCard
            key={g.value}
            label={g.label}
            sublabel={g.sub}
            emoji={g.emoji}
            selected={data.goals.includes(g.value)}
            onPress={() => toggle(g.value)}
            fullWidth
          />
        ))}
      </View>
      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={() => router.push('/(onboarding)/diet')} disabled={data.goals.length === 0} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 24, gap: 10 },
  btnWrap: { paddingHorizontal: 24, paddingTop: 24 },
});
