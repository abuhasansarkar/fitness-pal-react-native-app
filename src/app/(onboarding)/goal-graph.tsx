import React, { useEffect } from 'react';
import { View, Text, StyleSheet, useColorScheme, Dimensions } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay, Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

const { width } = Dimensions.get('window');
const CHART_W = width - 48;
const CHART_H = 180;

export default function GoalGraphScreen() {
  const router = useRouter();
  const { data } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;
  const trackBg = isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated;

  const lineProgress = useSharedValue(0);
  const cardOp = useSharedValue(0);
  const cardY = useSharedValue(20);

  useEffect(() => {
    lineProgress.value = withTiming(1, { duration: 1200, easing: Easing.out(Easing.cubic) });
    cardOp.value = withDelay(600, withTiming(1, { duration: 500 }));
    cardY.value = withDelay(600, withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) }));
  }, []);

  const lineStyle = useAnimatedStyle(() => ({ width: lineProgress.value * CHART_W }));
  const cardStyle = useAnimatedStyle(() => ({ opacity: cardOp.value, transform: [{ translateY: cardY.value }] }));

  const weeks = parseInt(data.accomplishBy);
  const startW = data.weightValue;
  const endW = data.targetWeightValue;
  const diff = startW - endW;
  const weeklyLoss = (diff / weeks).toFixed(1);

  // Generate chart points
  const points = Array.from({ length: 6 }, (_, i) => ({
    x: (i / 5) * CHART_W,
    y: CHART_H - ((i / 5) * CHART_H * 0.7) - 20,
    label: `W${Math.round((i / 5) * weeks)}`,
    weight: (startW - (i / 5) * diff).toFixed(0),
  }));

  return (
    <OnboardingShell step={12} totalSteps={22}>
      <StepTitle title="Your personalized projection" subtitle="Based on your goals and body data, here's your path." />

      <View style={styles.container}>
        {/* Chart */}
        <View style={[styles.chartCard, { backgroundColor: surface, borderColor: border }]}>
          <View style={[styles.chartArea, { height: CHART_H }]}>
            {/* Grid lines */}
            {[0, 1, 2, 3].map((i) => (
              <View key={i} style={[styles.gridLine, { top: (i / 3) * CHART_H, backgroundColor: trackBg }]} />
            ))}
            {/* Animated line */}
            <View style={styles.lineContainer}>
              <Animated.View style={[styles.line, lineStyle]} />
            </View>
            {/* Points */}
            {points.map((p, i) => (
              <View key={i} style={[styles.point, { left: p.x - 6, top: p.y - 6 }]}>
                <View style={[styles.dot, { backgroundColor: i === 5 ? Colors.secondary : Colors.primary }]} />
              </View>
            ))}
          </View>
          {/* X labels */}
          <View style={styles.xLabels}>
            {points.map((p, i) => (
              <Text key={i} style={[styles.xLabel, { color: sub }]}>{p.label}</Text>
            ))}
          </View>
        </View>

        {/* Stats */}
        <Animated.View style={[styles.statsRow, cardStyle]}>
          {[
            { label: 'Start', value: `${startW} ${data.weightUnit}`, color: Colors.primary },
            { label: 'Goal', value: `${endW} ${data.weightUnit}`, color: Colors.secondary },
            { label: 'Weekly', value: `-${weeklyLoss} ${data.weightUnit}`, color: '#FF6B9D' },
            { label: 'Timeline', value: `${weeks}w`, color: '#FFB347' },
          ].map((s) => (
            <View key={s.label} style={[styles.statCard, { backgroundColor: surface, borderColor: border }]}>
              <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { color: sub }]}>{s.label}</Text>
            </View>
          ))}
        </Animated.View>

        <Animated.View style={[styles.infoBox, cardStyle]}>
          <Text style={styles.infoEmoji}>🤖</Text>
          <Text style={[styles.infoText, { color: sub }]}>
            Our AI will adjust your plan weekly based on your actual progress — no rigid diets!
          </Text>
        </Animated.View>
      </View>

      <View style={styles.btnWrap}>
        <PrimaryButton label="This looks great!" onPress={() => router.push('/(onboarding)/calories-burned')} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, gap: 16 },
  chartCard: { borderRadius: 20, borderWidth: 1, padding: 16, overflow: 'hidden' },
  chartArea: { position: 'relative' },
  gridLine: { position: 'absolute', left: 0, right: 0, height: 1 },
  lineContainer: { position: 'absolute', bottom: 20, left: 0, overflow: 'hidden' },
  line: { height: 3, borderRadius: 2, backgroundColor: Colors.primary, opacity: 0.8 },
  point: { position: 'absolute' },
  dot: { width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: '#fff' },
  xLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  xLabel: { fontSize: 10, fontWeight: '500' },
  statsRow: { flexDirection: 'row', gap: 8 },
  statCard: { flex: 1, padding: 12, borderRadius: 14, borderWidth: 1, alignItems: 'center', gap: 2 },
  statValue: { fontSize: 13, fontWeight: '700' },
  statLabel: { fontSize: 10 },
  infoBox: { flexDirection: 'row', gap: 12, padding: 14, borderRadius: 14, backgroundColor: 'rgba(124,92,255,0.08)', alignItems: 'flex-start' },
  infoEmoji: { fontSize: 20 },
  infoText: { flex: 1, fontSize: 13, lineHeight: 19 },
  btnWrap: { paddingHorizontal: 24, paddingBottom: 24 },
});
