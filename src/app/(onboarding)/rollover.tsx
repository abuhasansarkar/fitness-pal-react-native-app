import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

export default function RolloverScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;

  return (
    <OnboardingShell step={14} totalSteps={22}>
      <StepTitle title="Rollover extra calories?" subtitle="Unused calories from one day can carry over to the next." />

      <View style={styles.container}>
        {/* Visual explainer */}
        <View style={[styles.explainer, { backgroundColor: surface, borderColor: border }]}>
          <View style={styles.dayRow}>
            <View style={styles.dayCol}>
              <Text style={[styles.dayLabel, { color: sub }]}>Monday</Text>
              <View style={[styles.barTrack, { backgroundColor: isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated }]}>
                <View style={[styles.barFill, { width: '60%', backgroundColor: Colors.primary }]} />
              </View>
              <Text style={[styles.dayCalories, { color: text }]}>1,200 / 1,800</Text>
              <Text style={[styles.surplus, { color: Colors.secondary }]}>+600 surplus</Text>
            </View>
            <Text style={[styles.arrow, { color: data.rolloverCalories ? Colors.primary : sub }]}>
              {data.rolloverCalories ? '→' : '✕'}
            </Text>
            <View style={styles.dayCol}>
              <Text style={[styles.dayLabel, { color: sub }]}>Tuesday</Text>
              <View style={[styles.barTrack, { backgroundColor: isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated }]}>
                <View style={[styles.barFill, { width: data.rolloverCalories ? '100%' : '78%', backgroundColor: data.rolloverCalories ? Colors.secondary : Colors.primary }]} />
              </View>
              <Text style={[styles.dayCalories, { color: text }]}>
                {data.rolloverCalories ? '2,400' : '1,800'} cal
              </Text>
              <Text style={[styles.surplus, { color: data.rolloverCalories ? Colors.secondary : sub }]}>
                {data.rolloverCalories ? 'Rolled over!' : 'Normal budget'}
              </Text>
            </View>
          </View>
        </View>

        {/* Toggle options */}
        {[
          { value: true, label: 'Yes, roll over calories', sub: 'More flexibility on active days', emoji: '🔄' },
          { value: false, label: 'No, reset each day', sub: 'Consistent daily structure', emoji: '📅' },
        ].map((o) => (
          <TouchableOpacity
            key={String(o.value)}
            onPress={() => set({ rolloverCalories: o.value })}
            activeOpacity={0.8}
            style={[styles.optCard, {
              backgroundColor: data.rolloverCalories === o.value ? 'rgba(124,92,255,0.15)' : surface,
              borderColor: data.rolloverCalories === o.value ? Colors.primary : border,
            }]}
          >
            <Text style={styles.optEmoji}>{o.emoji}</Text>
            <View style={styles.optText}>
              <Text style={[styles.optLabel, { color: text }]}>{o.label}</Text>
              <Text style={[styles.optSub, { color: sub }]}>{o.sub}</Text>
            </View>
            <View style={[styles.radio, { borderColor: data.rolloverCalories === o.value ? Colors.primary : border }]}>
              {data.rolloverCalories === o.value && <View style={styles.radioDot} />}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={() => router.push('/(onboarding)/commit')} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, gap: 16 },
  explainer: { padding: 16, borderRadius: 20, borderWidth: 1 },
  dayRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dayCol: { flex: 1, gap: 6 },
  dayLabel: { fontSize: 12, fontWeight: '600' },
  barTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 4 },
  dayCalories: { fontSize: 13, fontWeight: '600' },
  surplus: { fontSize: 11, fontWeight: '600' },
  arrow: { fontSize: 24, fontWeight: '300' },
  optCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, borderWidth: 1.5, gap: 12 },
  optEmoji: { fontSize: 24 },
  optText: { flex: 1 },
  optLabel: { fontSize: 15, fontWeight: '600' },
  optSub: { fontSize: 12, marginTop: 2 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  btnWrap: { paddingHorizontal: 24, paddingBottom: 24 },
});
