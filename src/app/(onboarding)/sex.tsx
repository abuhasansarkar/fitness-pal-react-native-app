import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { OnboardingShell } from '../../components/ui/OnboardingShell';
import { StepTitle } from '../../components/ui/StepTitle';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { useOnboardingStore, Sex } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

const OPTIONS: { value: Sex; label: string; emoji: string; sub: string }[] = [
  { value: 'male', label: 'Male', emoji: '♂️', sub: 'Biological male' },
  { value: 'female', label: 'Female', emoji: '♀️', sub: 'Biological female' },
  { value: 'other', label: 'Prefer not to say', emoji: '⚧', sub: 'Non-binary / other' },
];

function SexCard({ value, label, emoji, sub, selected, onPress }: any) {
  const isDark = useColorScheme() === 'dark';
  const scale = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={anim}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={() => { scale.value = withTiming(0.97, { duration: 80 }); }}
        onPressOut={() => { scale.value = withTiming(1, { duration: 120 }); }}
        activeOpacity={0.85}
        style={[styles.card, {
          backgroundColor: selected ? 'rgba(124,92,255,0.15)' : isDark ? Colors.dark.surface : Colors.light.surface,
          borderColor: selected ? Colors.primary : isDark ? Colors.dark.border : Colors.light.border,
        }]}
      >
        <Text style={styles.emoji}>{emoji}</Text>
        <View style={styles.textCol}>
          <Text style={[styles.label, { color: isDark ? Colors.dark.text : Colors.light.text }]}>{label}</Text>
          <Text style={[styles.sub, { color: isDark ? Colors.dark.textSecondary : Colors.light.textSecondary }]}>{sub}</Text>
        </View>
        <View style={[styles.radio, { borderColor: selected ? Colors.primary : isDark ? Colors.dark.border : Colors.light.border }]}>
          {selected && <View style={styles.radioDot} />}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function SexScreen() {
  const router = useRouter();
  const { data, set } = useOnboardingStore();

  return (
    <OnboardingShell step={1} totalSteps={22}>
      <StepTitle title="What's your biological sex?" subtitle="This helps us calculate your accurate calorie and nutrition needs." />
      <View style={styles.list}>
        {OPTIONS.map((o) => (
          <SexCard key={o.value} {...o} selected={data.sex === o.value} onPress={() => set({ sex: o.value })} />
        ))}
      </View>
      <View style={styles.btnWrap}>
        <PrimaryButton label="Continue" onPress={() => router.push('/(onboarding)/workouts')} disabled={!data.sex} />
      </View>
    </OnboardingShell>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 24, gap: 12 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 18, borderRadius: 16, borderWidth: 1.5, gap: 14 },
  emoji: { fontSize: 28, width: 36, textAlign: 'center' },
  textCol: { flex: 1 },
  label: { fontSize: 16, fontWeight: '600' },
  sub: { fontSize: 13, marginTop: 2 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  btnWrap: { paddingHorizontal: 24, paddingTop: 32 },
});
