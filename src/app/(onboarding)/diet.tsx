import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { SelectCard } from '../../components/ui/SelectCard';
import { useOnboardingStore, Diet } from '../../store/onboarding.store';

const DIETS: { value: Diet; label: string; emoji: string; sub: string }[] = [
  { value: 'none', label: 'No Restrictions', emoji: '🍽️', sub: 'I eat everything' },
  { value: 'vegetarian', label: 'Vegetarian', emoji: '🥗', sub: 'No meat, fish OK' },
  { value: 'vegan', label: 'Vegan', emoji: '🌱', sub: 'No animal products' },
  { value: 'keto', label: 'Keto', emoji: '🥑', sub: 'Low carb, high fat' },
  { value: 'paleo', label: 'Paleo', emoji: '🥩', sub: 'Whole foods only' },
  { value: 'gluten_free', label: 'Gluten Free', emoji: '🌾', sub: 'No gluten products' },
  { value: 'dairy_free', label: 'Dairy Free', emoji: '🥛', sub: 'No dairy products' },
];

export default function DietScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();

  const toggle = (d: Diet) => {
    if (d === 'none') { set({ diets: ['none'] }); return; }
    const current = data.diets.filter((x) => x !== 'none');
    const next = current.includes(d) ? current.filter((x) => x !== d) : [...current, d];
    set({ diets: next.length === 0 ? ['none'] : next });
  };

  return (
    <OnboardingShell step={10} totalSteps={22} scrollable>
      <StepTitle title="Any dietary preferences?" subtitle="We'll tailor your meal suggestions accordingly." />
      <View style={styles.list}>
        {DIETS.map((d) => (
          <SelectCard
            key={d.value}
            label={d.label}
            sublabel={d.sub}
            emoji={d.emoji}
            selected={data.diets.includes(d.value)}
            onPress={() => toggle(d.value)}
            fullWidth
          />
        ))}
      </View>
      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={() => router.push('/(onboarding)/accomplish')} disabled={data.diets.length === 0} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 24, gap: 10 },
  btnWrap: { paddingHorizontal: 24, paddingTop: 24 },
});
