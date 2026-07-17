import React, { useEffect } from 'react';
import { View, Text, StyleSheet, useColorScheme, Dimensions } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay,
  withSequence, withSpring, Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

const { width } = Dimensions.get('window');

const CONFETTI_COLORS = [Colors.primary, Colors.secondary, '#FF6B9D', '#FFB347', '#7FFF00'];

function ConfettiDot({ x, color, delay }: { x: number; color: string; delay: number }) {
  const y = useSharedValue(-20);
  const op = useSharedValue(0);
  const rot = useSharedValue(0);
  useEffect(() => {
    op.value = withDelay(delay, withTiming(1, { duration: 200 }));
    y.value = withDelay(delay, withTiming(400, { duration: 1200, easing: Easing.in(Easing.quad) }));
    rot.value = withDelay(delay, withTiming(720, { duration: 1200 }));
    setTimeout(() => { op.value = withTiming(0, { duration: 300 }); }, delay + 900);
  }, []);
  const style = useAnimatedStyle(() => ({
    opacity: op.value,
    transform: [{ translateY: y.value }, { rotate: `${rot.value}deg` }],
  }));
  return (
    <Animated.View style={[styles.confetti, { left: x, backgroundColor: color }, style]} />
  );
}

export default function ThankYouScreen() {
  const router = useRouter();
  const { data } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;

  const scale = useSharedValue(0);
  const op = useSharedValue(0);
  const contentOp = useSharedValue(0);
  const contentY = useSharedValue(30);

  const confettiDots = Array.from({ length: 20 }, (_, i) => ({
    x: Math.random() * width,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    delay: Math.random() * 600,
  }));

  useEffect(() => {
    scale.value = withDelay(200, withSpring(1, { damping: 10, stiffness: 120 }));
    op.value = withDelay(200, withTiming(1, { duration: 400 }));
    contentOp.value = withDelay(600, withTiming(1, { duration: 500 }));
    contentY.value = withDelay(600, withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) }));
  }, []);

  const emojiStyle = useAnimatedStyle(() => ({ opacity: op.value, transform: [{ scale: scale.value }] }));
  const contentStyle = useAnimatedStyle(() => ({ opacity: contentOp.value, transform: [{ translateY: contentY.value }] }));

  return (
    <OnboardingShell step={18} totalSteps={22} hideBack>
      {/* Confetti */}
      <View style={styles.confettiLayer} pointerEvents="none">
        {confettiDots.map((d, i) => <ConfettiDot key={i} {...d} />)}
      </View>

      <View style={styles.container}>
        <Animated.Text style={[styles.bigEmoji, emojiStyle]}>🎉</Animated.Text>

        <Animated.View style={[styles.textBlock, contentStyle]}>
          <Text style={[styles.title, { color: text }]}>You're all set!</Text>
          <Text style={[styles.subtitle, { color: sub }]}>
            Your personalized AI fitness & nutrition plan is ready. Let's start your transformation journey.
          </Text>
        </Animated.View>

        <Animated.View style={[styles.statsRow, contentStyle]}>
          {[
            { emoji: '🔥', value: `${data.dailyCalorieGoal}`, label: 'Daily Calories' },
            { emoji: '💪', value: `${data.dailyProteinGoal}g`, label: 'Protein Goal' },
            { emoji: '📅', value: `${data.accomplishBy}w`, label: 'Timeline' },
          ].map((s) => (
            <View key={s.label} style={[styles.statCard, {
              backgroundColor: isDark ? Colors.dark.surface : Colors.light.surface,
              borderColor: isDark ? Colors.dark.border : Colors.light.border,
            }]}>
              <Text style={styles.statEmoji}>{s.emoji}</Text>
              <Text style={[styles.statValue, { color: Colors.primary }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { color: sub }]}>{s.label}</Text>
            </View>
          ))}
        </Animated.View>

        <Animated.View style={[styles.btnWrap, contentStyle]}>
          <PrimaryButton label="Start My Free Trial 🚀" onPress={() => router.push('/(onboarding)/paywall')} />
          <Text style={[styles.trialNote, { color: sub }]}>7-day free trial · Cancel anytime</Text>
        </Animated.View>
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  confettiLayer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 },
  confetti: { position: 'absolute', width: 10, height: 10, borderRadius: 2 },
  container: { flex: 1, paddingHorizontal: 24, alignItems: 'center', justifyContent: 'center', gap: 28, zIndex: 1 },
  bigEmoji: { fontSize: 80 },
  textBlock: { alignItems: 'center', gap: 10 },
  title: { fontSize: 32, fontWeight: '800', letterSpacing: -0.5, textAlign: 'center' },
  subtitle: { fontSize: 15, textAlign: 'center', lineHeight: 22, maxWidth: 300 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: { flex: 1, padding: 14, borderRadius: 16, borderWidth: 1, alignItems: 'center', gap: 4 },
  statEmoji: { fontSize: 20 },
  statValue: { fontSize: 16, fontWeight: '700' },
  statLabel: { fontSize: 10, textAlign: 'center' },
  btnWrap: { width: '100%', gap: 12 },
  trialNote: { fontSize: 12, textAlign: 'center' },
});
