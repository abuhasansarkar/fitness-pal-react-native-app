import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

function UnitToggle({ unit, onChange }: { unit: 'imperial' | 'metric'; onChange: (u: 'imperial' | 'metric') => void }) {
  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated;
  return (
    <View style={[styles.toggle, { backgroundColor: bg }]}>
      {(['imperial', 'metric'] as const).map((u) => (
        <TouchableOpacity
          key={u}
          onPress={() => onChange(u)}
          style={[styles.toggleBtn, unit === u && styles.toggleActive]}
        >
          <Text style={[styles.toggleLabel, { color: unit === u ? '#fff' : isDark ? Colors.dark.textSecondary : Colors.light.textSecondary }]}>
            {u === 'imperial' ? 'ft / in' : 'cm'}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function Drum({ values, selected, onSelect }: { values: number[]; selected: number; onSelect: (v: number) => void }) {
  const isDark = useColorScheme() === 'dark';
  return (
    <ScrollView style={styles.drum} showsVerticalScrollIndicator={false} snapToInterval={52} decelerationRate="fast">
      {values.map((v) => (
        <TouchableOpacity key={v} onPress={() => onSelect(v)} style={styles.drumItem}>
          <Text style={[styles.drumText, {
            color: selected === v ? Colors.primary : isDark ? Colors.dark.textSecondary : Colors.light.textSecondary,
            fontSize: selected === v ? 26 : 18,
            fontWeight: selected === v ? '700' : '400',
          }]}>{v}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

export default function HeightScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;

  const ftValues = Array.from({ length: 5 }, (_, i) => i + 3); // 3–7 ft
  const inValues = Array.from({ length: 12 }, (_, i) => i);    // 0–11 in
  const cmValues = Array.from({ length: 121 }, (_, i) => i + 100); // 100–220 cm

  return (
    <OnboardingShell step={5} totalSteps={22}>
      <StepTitle title="What's your height?" subtitle="Used to calculate your BMR and daily calorie needs." />

      <View style={styles.center}>
        <UnitToggle unit={data.heightUnit} onChange={(u) => set({ heightUnit: u })} />

        <View style={[styles.pickerCard, { backgroundColor: surface, borderColor: border }]}>
          {data.heightUnit === 'imperial' ? (
            <View style={styles.drumRow}>
              <View style={styles.drumCol}>
                <Text style={[styles.drumUnit, { color: text }]}>ft</Text>
                <Drum values={ftValues} selected={data.heightFt} onSelect={(v) => set({ heightFt: v })} />
              </View>
              <View style={styles.drumDivider} />
              <View style={styles.drumCol}>
                <Text style={[styles.drumUnit, { color: text }]}>in</Text>
                <Drum values={inValues} selected={data.heightIn} onSelect={(v) => set({ heightIn: v })} />
              </View>
            </View>
          ) : (
            <View style={styles.drumCol}>
              <Text style={[styles.drumUnit, { color: text }]}>cm</Text>
              <Drum values={cmValues} selected={data.heightCm} onSelect={(v) => set({ heightCm: v })} />
            </View>
          )}
          <View style={styles.selectorLine} />
        </View>

        <Text style={[styles.display, { color: text }]}>
          {data.heightUnit === 'imperial'
            ? `${data.heightFt}' ${data.heightIn}"`
            : `${data.heightCm} cm`}
        </Text>
      </View>

      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={() => router.push('/(onboarding)/weight')} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', paddingHorizontal: 24, gap: 20 },
  toggle: { flexDirection: 'row', borderRadius: 12, padding: 4, gap: 4 },
  toggleBtn: { paddingHorizontal: 24, paddingVertical: 8, borderRadius: 10 },
  toggleActive: { backgroundColor: Colors.primary },
  toggleLabel: { fontSize: 14, fontWeight: '600' },
  pickerCard: { width: '100%', borderRadius: 24, borderWidth: 1, padding: 20, height: 200, overflow: 'hidden', position: 'relative' },
  drumRow: { flexDirection: 'row', flex: 1 },
  drumCol: { flex: 1, alignItems: 'center', gap: 8 },
  drumUnit: { fontSize: 13, fontWeight: '600', letterSpacing: 1 },
  drum: { flex: 1, width: '100%' },
  drumItem: { height: 52, alignItems: 'center', justifyContent: 'center' },
  drumText: {},
  drumDivider: { width: 1, backgroundColor: 'rgba(124,92,255,0.2)', marginVertical: 8 },
  selectorLine: { position: 'absolute', left: 20, right: 20, top: '50%', height: 1, backgroundColor: 'rgba(124,92,255,0.3)' },
  display: { fontSize: 32, fontWeight: '700', letterSpacing: -1 },
  btnWrap: { paddingHorizontal: 24, paddingBottom: 24 },
});
