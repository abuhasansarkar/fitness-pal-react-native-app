import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme, ScrollView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 80 }, (_, i) => currentYear - 13 - i);

function Drum({ items, selected, onSelect, width: w = 80 }: { items: (string | number)[]; selected: string | number; onSelect: (v: any) => void; width?: number }) {
  const isDark = useColorScheme() === 'dark';
  return (
    <ScrollView style={{ width: w, height: 180 }} showsVerticalScrollIndicator={false} snapToInterval={48} decelerationRate="fast">
      <View style={{ height: 66 }} />
      {items.map((v) => (
        <TouchableOpacity key={String(v)} onPress={() => onSelect(v)} style={styles.drumItem}>
          <Text style={[styles.drumText, {
            color: selected === v ? Colors.primary : isDark ? Colors.dark.textSecondary : Colors.light.textSecondary,
            fontSize: selected === v ? 22 : 16,
            fontWeight: selected === v ? '700' : '400',
          }]}>{v}</Text>
        </TouchableOpacity>
      ))}
      <View style={{ height: 66 }} />
    </ScrollView>
  );
}

export default function DobScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;

  const dob = data.dateOfBirth ?? new Date(1995, 0, 1);
  const [month, setMonth] = useState(MONTHS[dob.getMonth()]);
  const [day, setDay] = useState(dob.getDate());
  const [year, setYear] = useState(dob.getFullYear());

  const age = currentYear - year;

  const handleContinue = () => {
    const monthIdx = MONTHS.indexOf(month as string);
    set({ dateOfBirth: new Date(year as number, monthIdx, day as number) });
    router.push('/(onboarding)/trainer');
  };

  return (
    <OnboardingShell step={7} totalSteps={22}>
      <StepTitle title="When were you born?" subtitle="Your age helps us fine-tune your calorie calculations." />

      <View style={styles.center}>
        <View style={[styles.pickerCard, { backgroundColor: surface, borderColor: border }]}>
          <View style={styles.selectorHighlight} />
          <View style={styles.drums}>
            <Drum items={MONTHS} selected={month} onSelect={setMonth} width={72} />
            <Drum items={DAYS} selected={day} onSelect={setDay} width={56} />
            <Drum items={YEARS} selected={year} onSelect={setYear} width={80} />
          </View>
        </View>

        <View style={[styles.ageBadge, { backgroundColor: 'rgba(124,92,255,0.12)', borderColor: Colors.primary }]}>
          <Text style={[styles.ageLabel, { color: sub }]}>Your age</Text>
          <Text style={[styles.ageValue, { color: text }]}>{age} years old</Text>
        </View>
      </View>

      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={handleContinue} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', paddingHorizontal: 24, gap: 20 },
  pickerCard: { width: '100%', borderRadius: 24, borderWidth: 1, padding: 16, overflow: 'hidden', position: 'relative' },
  selectorHighlight: {
    position: 'absolute', left: 16, right: 16,
    top: '50%', marginTop: -24, height: 48,
    backgroundColor: 'rgba(124,92,255,0.08)',
    borderRadius: 12, borderWidth: 1, borderColor: 'rgba(124,92,255,0.2)',
  },
  drums: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  drumItem: { height: 48, alignItems: 'center', justifyContent: 'center' },
  drumText: {},
  ageBadge: { paddingHorizontal: 32, paddingVertical: 14, borderRadius: 16, borderWidth: 1, alignItems: 'center' },
  ageLabel: { fontSize: 12, fontWeight: '500' },
  ageValue: { fontSize: 24, fontWeight: '700' },
  btnWrap: { paddingHorizontal: 24, paddingBottom: 24 },
});
