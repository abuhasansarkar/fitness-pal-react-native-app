import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withRepeat, Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { useOnboardingStore, computeGoals } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

const STEPS = [
  { label: 'Analyzing your body metrics...', emoji: '📊' },
  { label: 'Calculating your BMR & TDEE...', emoji: '🧮' },
  { label: 'Building your nutrition profile...', emoji: '🥗' },
  { label: 'Personalizing your meal plan...', emoji: '🍽️' },
  { label: 'Setting up AI coaching...', emoji: '🤖' },
  { label: 'Finalizing your plan...', emoji: '✨' },
];

export default function AISetupScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();
  const isDark = useColorScheme() === 'dark';
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;

  const [currentStep, setCurrentStep] = useState(0);
  const [done, setDone] = useState(false);

  const ringRotate = useSharedValue(0);
  const logoScale = useSharedValue(0.8);
  const logoOp = useSharedValue(0);
  const progressVal = useSharedValue(0);

  useEffect(() => {
    logoOp.value = withTiming(1, { duration: 400 });
    logoScale.value = withTiming(1, { duration: 400, easing: Easing.out(Easing.back(1.2)) });
    ringRotate.value = withRepeat(withTiming(360, { duration: 1800, easing: Easing.linear }), -1, false);

    const computed = computeGoals(data);
    set(computed);

    STEPS.forEach((_, i) => {
      setTimeout(() => {
        setCurrentStep(i);
        progressVal.value = withTiming((i + 1) / STEPS.length, { duration: 400 });
      }, i * 600);
    });

    setTimeout(() => {
      setDone(true);
      setTimeout(() => router.push('/(onboarding)/plan-summary'), 700);
    }, STEPS.length * 600 + 300);
  }, []);

  const ringStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${ringRotate.value}deg` }] }));
  const logoStyle = useAnimatedStyle(() => ({ opacity: logoOp.value, transform: [{ scale: logoScale.value }] }));
  const barStyle = useAnimatedStyle(() => ({ width: `${progressVal.value * 100}%` }));

  return (
    <OnboardingShell step={16} totalSteps={22} hideBack>
      <View style={styles.container}>
        <View style={styles.logoWrap}>
          <Animated.View style={[styles.ring, ringStyle]} />
          <Animated.View style={[styles.logoInner, logoStyle]}>
            <Text style={styles.logoEmoji}>🤖</Text>
          </Animated.View>
        </View>

        <Text style={[styles.title, { color: text }]}>
          {done ? 'Your plan is ready! 🎉' : 'Building your AI plan...'}
        </Text>
        <Text style={[styles.subtitle, { color: sub }]}>
          {done ? 'Personalized just for you' : 'This takes just a moment'}
        </Text>

        <View style={[styles.progressTrack, { backgroundColor: isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated }]}>
          <Animated.View style={[styles.progressBar, barStyle]} />
        </View>

        <View style={[styles.stepsList, { backgroundColor: surface, borderColor: border }]}>
          {STEPS.map((s, i) => (
            <View key={i} style={styles.stepRow}>
              <Text style={styles.stepEmoji}>{s.emoji}</Text>
              <Text style={[styles.stepLabel, {
                color: i < currentStep ? Colors.primary : i === currentStep ? text : sub,
                fontWeight: i <= currentStep ? '600' : '400',
              }]}>{s.label}</Text>
              {i < currentStep && <Text style={styles.check}>✓</Text>}
            </View>
          ))}
        </View>
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, alignItems: 'center', gap: 20, paddingTop: 16 },
  logoWrap: { width: 120, height: 120, alignItems: 'center', justifyContent: 'center' },
  ring: {
    position: 'absolute', width: 120, height: 120, borderRadius: 60,
    borderWidth: 3, borderColor: Colors.primary,
    borderTopColor: 'transparent', borderRightColor: 'transparent',
  },
  logoInner: {
    width: 88, height: 88, borderRadius: 44,
    backgroundColor: 'rgba(124,92,255,0.15)',
    borderWidth: 1.5, borderColor: 'rgba(124,92,255,0.3)',
    alignItems: 'center', justifyContent: 'center',
  },
  logoEmoji: { fontSize: 36 },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  subtitle: { fontSize: 14, textAlign: 'center', marginTop: -12 },
  progressTrack: { width: '100%', height: 6, borderRadius: 3, overflow: 'hidden' },
  progressBar: { height: '100%', borderRadius: 3, backgroundColor: Colors.primary },
  stepsList: { width: '100%', borderRadius: 20, borderWidth: 1, padding: 16, gap: 14 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepEmoji: { fontSize: 16, width: 24 },
  stepLabel: { flex: 1, fontSize: 13 },
  check: { color: Colors.primary, fontSize: 14, fontWeight: '700' },
});
