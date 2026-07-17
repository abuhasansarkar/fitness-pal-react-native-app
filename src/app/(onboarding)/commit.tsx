import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

const LEVELS = [
  { value: 'casual', label: 'Casual', sub: 'I\'ll track when I remember', emoji: '😌', desc: 'Flexible reminders, no pressure' },
  { value: 'moderate', label: 'Moderate', sub: 'I\'ll track most days', emoji: '💪', desc: 'Daily nudges, weekly check-ins', recommended: true },
  { value: 'serious', label: 'Serious', sub: 'I\'m fully committed', emoji: '🔥', desc: 'Full tracking, AI coaching, alerts' },
] as const;

export default function CommitScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;

  return (
    <OnboardingShell step={15} totalSteps={22}>
      <StepTitle title="How committed are you?" subtitle="We'll set your notification frequency and coaching intensity." />

      <View style={styles.container}>
        {LEVELS.map((l) => (
          <TouchableOpacity
            key={l.value}
            onPress={() => set({ commitLevel: l.value })}
            activeOpacity={0.8}
            style={[styles.card, {
              backgroundColor: data.commitLevel === l.value ? 'rgba(124,92,255,0.15)' : surface,
              borderColor: data.commitLevel === l.value ? Colors.primary : border,
            }]}
          >
            <Text style={styles.emoji}>{l.emoji}</Text>
            <View style={styles.cardText}>
              <View style={styles.cardRow}>
                <Text style={[styles.cardLabel, { color: text }]}>{l.label}</Text>
                {'recommended' in l && l.recommended && (
                  <View style={styles.badge}><Text style={styles.badgeText}>Most Popular</Text></View>
                )}
              </View>
              <Text style={[styles.cardSub, { color: sub }]}>{l.sub}</Text>
              <Text style={[styles.cardDesc, { color: sub }]}>{l.desc}</Text>
            </View>
            <View style={[styles.radio, { borderColor: data.commitLevel === l.value ? Colors.primary : border }]}>
              {data.commitLevel === l.value && <View style={styles.radioDot} />}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.btnWrap}>
        <PrimaryButton label="Commit to my goals!" onPress={() => router.push('/(onboarding)/ai-setup')} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, gap: 12 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 18, borderRadius: 18, borderWidth: 1.5, gap: 14 },
  emoji: { fontSize: 28 },
  cardText: { flex: 1, gap: 2 },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardLabel: { fontSize: 17, fontWeight: '700' },
  cardSub: { fontSize: 13 },
  cardDesc: { fontSize: 11, marginTop: 2 },
  badge: { backgroundColor: Colors.primary, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  btnWrap: { paddingHorizontal: 24, paddingBottom: 24 },
});
