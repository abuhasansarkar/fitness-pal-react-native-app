import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

export default function WeightScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;
  const trackBg = isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated;

  const lbs = data.weightUnit === 'lbs' ? data.weightValue : Math.round(data.weightValue * 2.20462);
  const kg = data.weightUnit === 'kg' ? data.weightValue : Math.round(data.weightValue * 0.453592);

  const handleChange = (val: string) => {
    const n = parseFloat(val) || 0;
    set({ weightValue: n });
  };

  const handleTargetChange = (val: string) => {
    const n = parseFloat(val) || 0;
    set({ targetWeightValue: n });
  };

  return (
    <OnboardingShell step={6} totalSteps={22}>
      <StepTitle title="What's your current weight?" subtitle="We'll use this to calculate your personalized plan." />

      <View style={styles.center}>
        {/* Unit toggle */}
        <View style={[styles.toggle, { backgroundColor: trackBg }]}>
          {(['lbs', 'kg'] as const).map((u) => (
            <TouchableOpacity key={u} onPress={() => set({ weightUnit: u })} style={[styles.toggleBtn, data.weightUnit === u && styles.toggleActive]}>
              <Text style={[styles.toggleLabel, { color: data.weightUnit === u ? '#fff' : sub }]}>{u}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Current weight */}
        <View style={[styles.inputCard, { backgroundColor: surface, borderColor: border }]}>
          <Text style={[styles.inputLabel, { color: sub }]}>Current Weight</Text>
          <View style={styles.inputRow}>
            <TextInput
              value={String(data.weightValue)}
              onChangeText={handleChange}
              keyboardType="decimal-pad"
              style={[styles.bigInput, { color: text }]}
            />
            <Text style={[styles.unit, { color: Colors.primary }]}>{data.weightUnit}</Text>
          </View>
          <Text style={[styles.convert, { color: sub }]}>
            {data.weightUnit === 'lbs' ? `≈ ${kg} kg` : `≈ ${lbs} lbs`}
          </Text>
        </View>

        {/* Target weight */}
        <View style={[styles.inputCard, { backgroundColor: surface, borderColor: border }]}>
          <Text style={[styles.inputLabel, { color: sub }]}>Goal Weight</Text>
          <View style={styles.inputRow}>
            <TextInput
              value={String(data.targetWeightValue)}
              onChangeText={handleTargetChange}
              keyboardType="decimal-pad"
              style={[styles.bigInput, { color: text }]}
            />
            <Text style={[styles.unit, { color: Colors.secondary }]}>{data.weightUnit}</Text>
          </View>
          <Text style={[styles.convert, { color: sub }]}>
            Difference: {Math.abs(data.weightValue - data.targetWeightValue).toFixed(1)} {data.weightUnit}
          </Text>
        </View>
      </View>

      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={() => router.push('/(onboarding)/dob')} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, paddingHorizontal: 24, gap: 16 },
  toggle: { flexDirection: 'row', borderRadius: 12, padding: 4, alignSelf: 'center' },
  toggleBtn: { paddingHorizontal: 32, paddingVertical: 10, borderRadius: 10 },
  toggleActive: { backgroundColor: Colors.primary },
  toggleLabel: { fontSize: 15, fontWeight: '700' },
  inputCard: { padding: 20, borderRadius: 20, borderWidth: 1, gap: 4 },
  inputLabel: { fontSize: 13, fontWeight: '500', letterSpacing: 0.3 },
  inputRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  bigInput: { fontSize: 48, fontWeight: '700', letterSpacing: -2, minWidth: 100 },
  unit: { fontSize: 20, fontWeight: '600' },
  convert: { fontSize: 13 },
  btnWrap: { paddingHorizontal: 24, paddingBottom: 24 },
});
