import React, { useEffect } from 'react';
import { View, Text, StyleSheet, useColorScheme, ScrollView, Dimensions } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay, Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

const { width } = Dimensions.get('window');

function MacroRing({ value, max, color, label, unit }: { value: number; max: number; color: string; label: string; unit: string }) {
  const isDark = useColorScheme() === 'dark';
  const pct = Math.min(value / max, 1);
  const size = 80;
  const stroke = 6;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = pct * circ;

  return (
    <View style={styles.macroItem}>
      <View style={[styles.macroRing, { width: size, height: size }]}>
        <View style={[styles.macroRingBg, { borderColor: isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated, borderWidth: stroke, borderRadius: size / 2, width: size, height: size }]} />
        <View style={[styles.macroRingFill, { borderColor: color, borderWidth: stroke, borderRadius: size / 2, width: size, height: size, opacity: pct }]} />
        <View style={styles.macroCenter}>
          <Text style={[styles.macroValue, { color }]}>{value}</Text>
          <Text style={[styles.macroUnit, { color: isDark ? Colors.dark.textTertiary : Colors.light.textTertiary }]}>{unit}</Text>
        </View>
      </View>
      <Text style={[styles.macroLabel, { color: isDark ? Colors.dark.textSecondary : Colors.light.textSecondary }]}>{label}</Text>
    </View>
  );
}

function StatRow({ emoji, label, value, color }: { emoji: string; label: string; value: string; color?: string }) {
  const isDark = useColorScheme() === 'dark';
  return (
    <View style={styles.statRow}>
      <Text style={styles.statEmoji}>{emoji}</Text>
      <Text style={[styles.statLabel, { color: isDark ? Colors.dark.textSecondary : Colors.light.textSecondary }]}>{label}</Text>
      <Text style={[styles.statValue, { color: color ?? (isDark ? Colors.dark.text : Colors.light.text) }]}>{value}</Text>
    </View>
  );
}

export default function PlanSummaryScreen() {
  const router = useRouter();
  const { data } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;

  const headerOp = useSharedValue(0);
  const headerY = useSharedValue(20);
  const cardOp = useSharedValue(0);

  useEffect(() => {
    headerOp.value = withTiming(1, { duration: 500 });
    headerY.value = withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) });
    cardOp.value = withDelay(200, withTiming(1, { duration: 500 }));
  }, []);

  const headerStyle = useAnimatedStyle(() => ({ opacity: headerOp.value, transform: [{ translateY: headerY.value }] }));
  const cardStyle = useAnimatedStyle(() => ({ opacity: cardOp.value }));

  const goalLabel: Record<string, string> = {
    lose_weight: 'Lose Weight', maintain: 'Maintain', gain_muscle: 'Build Muscle',
    improve_health: 'Improve Health', boost_energy: 'Boost Energy',
  };

  return (
    <OnboardingShell step={17} totalSteps={22} hideBack>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Animated.View style={[styles.heroCard, { backgroundColor: 'rgba(124,92,255,0.12)', borderColor: Colors.primary }, headerStyle]}>
          <Text style={styles.heroEmoji}>🎯</Text>
          <Text style={[styles.heroTitle, { color: text }]}>Your Daily Plan</Text>
          <Text style={[styles.heroCalories, { color: Colors.primary }]}>{data.dailyCalorieGoal}</Text>
          <Text style={[styles.heroUnit, { color: sub }]}>calories / day</Text>
        </Animated.View>

        {/* Macros */}
        <Animated.View style={[styles.section, { backgroundColor: surface, borderColor: border }, cardStyle]}>
          <Text style={[styles.sectionTitle, { color: text }]}>Daily Macros</Text>
          <View style={styles.macrosRow}>
            <MacroRing value={data.dailyProteinGoal} max={250} color="#FF6B9D" label="Protein" unit="g" />
            <MacroRing value={data.dailyCarbGoal} max={400} color={Colors.secondary} label="Carbs" unit="g" />
            <MacroRing value={data.dailyFatGoal} max={120} color="#FFB347" label="Fat" unit="g" />
          </View>
        </Animated.View>

        {/* Settings summary */}
        <Animated.View style={[styles.section, { backgroundColor: surface, borderColor: border }, cardStyle]}>
          <Text style={[styles.sectionTitle, { color: text }]}>Your Settings</Text>
          <StatRow emoji="🎯" label="Primary Goal" value={goalLabel[data.goals[0]] ?? 'Custom'} color={Colors.primary} />
          <View style={[styles.divider, { backgroundColor: border }]} />
          <StatRow emoji="🔥" label="Calories to Burn" value={`${data.caloriesBurnedGoal} cal/day`} />
          <View style={[styles.divider, { backgroundColor: border }]} />
          <StatRow emoji="📅" label="Timeline" value={`${data.accomplishBy} weeks`} />
          <View style={[styles.divider, { backgroundColor: border }]} />
          <StatRow emoji="🔄" label="Rollover Calories" value={data.rolloverCalories ? 'On' : 'Off'} />
          <View style={[styles.divider, { backgroundColor: border }]} />
          <StatRow emoji="💪" label="Workouts / Week" value={`${data.workoutsPerWeek} days`} />
          <View style={[styles.divider, { backgroundColor: border }]} />
          <StatRow emoji="⚖️" label="Goal Weight" value={`${data.targetWeightValue} ${data.weightUnit}`} />
        </Animated.View>

        {/* AI note */}
        <Animated.View style={[styles.aiNote, cardStyle]}>
          <Text style={styles.aiEmoji}>🤖</Text>
          <Text style={[styles.aiText, { color: sub }]}>
            Your AI coach will adjust these numbers weekly based on your real progress. Nothing is set in stone.
          </Text>
        </Animated.View>

        <View style={styles.btnWrap}>
          <PrimaryButton label="Looks perfect! Continue" onPress={() => router.push('/(onboarding)/thank-you')} />
        </View>
      </ScrollView>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 24, paddingBottom: 40, gap: 16 },
  heroCard: { borderRadius: 24, borderWidth: 1.5, padding: 24, alignItems: 'center', gap: 4 },
  heroEmoji: { fontSize: 36 },
  heroTitle: { fontSize: 18, fontWeight: '700' },
  heroCalories: { fontSize: 56, fontWeight: '800', letterSpacing: -2 },
  heroUnit: { fontSize: 14 },
  section: { borderRadius: 20, borderWidth: 1, padding: 20, gap: 14 },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  macrosRow: { flexDirection: 'row', justifyContent: 'space-around' },
  macroItem: { alignItems: 'center', gap: 8 },
  macroRing: { position: 'relative', alignItems: 'center', justifyContent: 'center' },
  macroRingBg: { position: 'absolute' },
  macroRingFill: { position: 'absolute' },
  macroCenter: { alignItems: 'center' },
  macroValue: { fontSize: 16, fontWeight: '700' },
  macroUnit: { fontSize: 10 },
  macroLabel: { fontSize: 12, fontWeight: '500' },
  statRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  statEmoji: { fontSize: 16, width: 24 },
  statLabel: { flex: 1, fontSize: 14 },
  statValue: { fontSize: 14, fontWeight: '600' },
  divider: { height: 1 },
  aiNote: { flexDirection: 'row', gap: 12, padding: 16, borderRadius: 16, backgroundColor: 'rgba(124,92,255,0.08)', alignItems: 'flex-start' },
  aiEmoji: { fontSize: 20 },
  aiText: { flex: 1, fontSize: 13, lineHeight: 20 },
  btnWrap: { marginTop: 8 },
});
