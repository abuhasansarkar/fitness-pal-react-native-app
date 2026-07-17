import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { SelectCard } from '../../components/ui/SelectCard';
import { useOnboardingStore, HearAbout } from '../../store/onboarding.store';

const OPTIONS: { value: HearAbout; label: string; emoji: string }[] = [
  { value: 'instagram', label: 'Instagram', emoji: '📸' },
  { value: 'tiktok', label: 'TikTok', emoji: '🎵' },
  { value: 'friend', label: 'Friend / Family', emoji: '👥' },
  { value: 'google', label: 'Google Search', emoji: '🔍' },
  { value: 'youtube', label: 'YouTube', emoji: '▶️' },
  { value: 'other', label: 'Other', emoji: '💬' },
];

export default function HearAboutScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();

  return (
    <OnboardingShell step={3} totalSteps={22} scrollable>
      <StepTitle title="Where did you hear about us?" subtitle="Help us understand how you found FitnessPal AI." />
      <View style={styles.list}>
        {OPTIONS.map((o) => (
          <SelectCard
            key={o.value}
            label={o.label}
            emoji={o.emoji}
            selected={data.hearAbout === o.value}
            onPress={() => set({ hearAbout: o.value })}
            fullWidth
          />
        ))}
      </View>
      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={() => router.push('/(onboarding)/tried-tracking')} disabled={!data.hearAbout} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 24, gap: 10 },
  btnWrap: { paddingHorizontal: 24, paddingTop: 24 },
});
