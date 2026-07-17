import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

const { width } = Dimensions.get('window');

const TIMELINES = [
  { value: '4', label: '4 weeks', sub: 'Fast track', emoji: '🚀', intensity: 'Aggressive' },
  { value: '8', label: '8 weeks', sub: 'Balanced', emoji: '⚡', intensity: 'Moderate' },
  { value: '12', label: '12 weeks', sub: 'Recommended', emoji: '🎯', intensity: 'Sustainable', recommended: true },
  { value: '24', label: '6 months', sub: 'Gradual', emoji: '🌱', intensity: 'Gentle' },
];

function MiniGraph({ weeks, isDark }: { weeks: number; isDark: boolean }) {
  const points = Array.from({ length: weeks + 1 }, (_, i) => ({
    x: (i / weeks) * (width - 96),
    y: 80 - (i / weeks) * 60,
  }));
  const trackBg = isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated;
  return (
    <View style={[styles.graph, { backgroundColor: trackBg }]}>
      <View style={styles.graphInner}>
        {points.map((p, i) => i > 0 && (
          <View key={i} style={[styles.graphDot, { left: p.x - 4, top: p.y - 4, backgroundColor: Colors.primary }]} />
        ))}
        <View style={[styles.graphLine, { backgroundColor: Colors.primary, opacity: 0.3 }]} />
      </View>
      <View style={styles.graphLabels}>
        <Text style={[styles.graphLabel, { color: isDark ? Colors.dark.textSecondary : Colors.light.textSecondary }]}>Now</Text>
        <Text style={[styles.graphLabel, { color: Colors.primary }]}>Goal ✓</Text>
      </View>
    </View>
  );
}

export default function AccomplishScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;

  return (
    <OnboardingShell step={11} totalSteps={22} scrollable>
      <StepTitle title="When do you want to reach your goal?" subtitle="We'll set the right pace for your journey." />

      <MiniGraph weeks={parseInt(data.accomplishBy)} isDark={isDark} />

      <View style={styles.list}>
        {TIMELINES.map((t) => (
          <TouchableOpacity
            key={t.value}
            onPress={() => set({ accomplishBy: t.value })}
            activeOpacity={0.8}
            style={[styles.card, {
              backgroundColor: data.accomplishBy === t.value ? 'rgba(124,92,255,0.15)' : surface,
              borderColor: data.accomplishBy === t.value ? Colors.primary : border,
            }]}
          >
            <Text style={styles.emoji}>{t.emoji}</Text>
            <View style={styles.cardText}>
              <View style={styles.cardRow}>
                <Text style={[styles.cardLabel, { color: text }]}>{t.label}</Text>
                {t.recommended && (
                  <View style={styles.badge}><Text style={styles.badgeText}>Recommended</Text></View>
                )}
              </View>
              <Text style={[styles.cardSub, { color: sub }]}>{t.sub} · {t.intensity}</Text>
            </View>
            <View style={[styles.radio, { borderColor: data.accomplishBy === t.value ? Colors.primary : border }]}>
              {data.accomplishBy === t.value && <View style={styles.radioDot} />}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={() => router.push('/(onboarding)/goal-graph')} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  graph: { marginHorizontal: 24, height: 100, borderRadius: 16, marginBottom: 8, overflow: 'hidden', justifyContent: 'space-between', padding: 12 },
  graphInner: { flex: 1, position: 'relative' },
  graphDot: { position: 'absolute', width: 8, height: 8, borderRadius: 4 },
  graphLine: { position: 'absolute', left: 0, right: 0, top: '50%', height: 2 },
  graphLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  graphLabel: { fontSize: 11, fontWeight: '600' },
  list: { paddingHorizontal: 24, gap: 10 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, borderWidth: 1.5, gap: 12 },
  emoji: { fontSize: 24 },
  cardText: { flex: 1, gap: 2 },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardLabel: { fontSize: 15, fontWeight: '600' },
  cardSub: { fontSize: 12 },
  badge: { backgroundColor: Colors.primary, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  btnWrap: { paddingHorizontal: 24, paddingTop: 24 },
});
