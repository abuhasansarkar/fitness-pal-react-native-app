import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

function YesNo({ label, value, onChange }: { label: string; value: boolean | null; onChange: (v: boolean) => void }) {
  const isDark = useColorScheme() === 'dark';
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;
  const text = isDark ? Colors.dark.text : Colors.light.text;
  return (
    <View style={styles.yesnoGroup}>
      <Text style={[styles.yesnoLabel, { color: text }]}>{label}</Text>
      <View style={styles.yesnoRow}>
        {[{ v: true, l: '✅ Yes' }, { v: false, l: '❌ No' }].map(({ v, l }) => (
          <TouchableOpacity
            key={String(v)}
            onPress={() => onChange(v)}
            activeOpacity={0.8}
            style={[styles.yesnoBtn, {
              backgroundColor: value === v ? 'rgba(124,92,255,0.15)' : surface,
              borderColor: value === v ? Colors.primary : border,
            }]}
          >
            <Text style={[styles.yesnoBtnLabel, { color: text }]}>{l}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

export default function TrainerScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;

  const canContinue = data.hasTrainer !== null && data.hasDietitian !== null;

  return (
    <OnboardingShell step={8} totalSteps={22}>
      <StepTitle title="Do you work with a professional?" subtitle="We'll complement your existing support system." />

      <View style={styles.container}>
        <YesNo label="Personal Trainer" value={data.hasTrainer} onChange={(v) => set({ hasTrainer: v })} />
        <YesNo label="Dietitian / Nutritionist" value={data.hasDietitian} onChange={(v) => set({ hasDietitian: v })} />

        <View style={styles.infoBox}>
          <Text style={styles.infoEmoji}>💡</Text>
          <Text style={[styles.infoText, { color: sub }]}>
            FitnessPal AI works alongside your trainer or dietitian — not as a replacement. Share your AI plan with them!
          </Text>
        </View>
      </View>

      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={() => router.push('/(onboarding)/goals')} disabled={!canContinue} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, gap: 20 },
  yesnoGroup: { gap: 10 },
  yesnoLabel: { fontSize: 16, fontWeight: '600' },
  yesnoRow: { flexDirection: 'row', gap: 12 },
  yesnoBtn: { flex: 1, padding: 16, borderRadius: 14, borderWidth: 1.5, alignItems: 'center' },
  yesnoBtnLabel: { fontSize: 14, fontWeight: '600' },
  infoBox: { flexDirection: 'row', gap: 12, padding: 16, borderRadius: 16, backgroundColor: 'rgba(124,92,255,0.08)', alignItems: 'flex-start' },
  infoEmoji: { fontSize: 20 },
  infoText: { flex: 1, fontSize: 13, lineHeight: 20 },
  btnWrap: { paddingHorizontal: 24, paddingBottom: 24 },
});
