import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  StatusBar, useColorScheme, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';

interface Props {
  step: number;
  totalSteps: number;
  onBack?: () => void;
  children: React.ReactNode;
  scrollable?: boolean;
  hideBack?: boolean;
}

export function OnboardingShell({
  step, totalSteps, onBack, children, scrollable = false, hideBack = false,
}: Props) {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? Colors.dark.background : Colors.light.background;
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const trackBg = isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated;

  const progress = useSharedValue(step / totalSteps);
  React.useEffect(() => {
    progress.value = withTiming(step / totalSteps, { duration: 400, easing: Easing.out(Easing.cubic) });
  }, [step]);

  const barStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));

  const handleBack = () => {
    if (onBack) { onBack(); return; }
    router.back();
  };

  const Wrapper = scrollable ? ScrollView : View;
  const wrapperProps = scrollable
    ? { contentContainerStyle: styles.scrollContent, showsVerticalScrollIndicator: false }
    : { style: styles.flex };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor="transparent" translucent />

      {/* Header */}
      <View style={styles.header}>
        {!hideBack ? (
          <TouchableOpacity onPress={handleBack} style={styles.backBtn} activeOpacity={0.7}>
            <Text style={[styles.backArrow, { color: text }]}>←</Text>
          </TouchableOpacity>
        ) : <View style={styles.backBtn} />}

        {/* Progress bar */}
        <View style={[styles.progressTrack, { backgroundColor: trackBg }]}>
          <Animated.View style={[styles.progressBar, barStyle]} />
        </View>

        <Text style={[styles.stepLabel, { color: sub }]}>{step}/{totalSteps}</Text>
      </View>

      {/* Content */}
      <Wrapper {...(wrapperProps as any)}>
        {children}
      </Wrapper>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 40 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 12,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  backArrow: { fontSize: 22, fontWeight: '300' },
  progressTrack: {
    flex: 1, height: 4, borderRadius: 2, overflow: 'hidden',
  },
  progressBar: {
    height: '100%', borderRadius: 2,
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
  },
  stepLabel: { fontSize: 11, fontWeight: '600', minWidth: 28, textAlign: 'right' },
});
