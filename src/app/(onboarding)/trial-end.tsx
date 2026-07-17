import React, { useEffect } from 'react';
import { View, Text, StyleSheet, useColorScheme, Dimensions } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay,
  withSpring, Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { PrimaryButton } from '../../components/ui/PrimaryButton';

const { width } = Dimensions.get('window');

export default function TrialEndScreen() {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const bg = isDark ? Colors.dark.background : Colors.light.background;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;

  const emojiScale = useSharedValue(0);
  const contentOp = useSharedValue(0);
  const contentY = useSharedValue(30);

  useEffect(() => {
    emojiScale.value = withDelay(200, withSpring(1, { damping: 10, stiffness: 120 }));
    contentOp.value = withDelay(500, withTiming(1, { duration: 500 }));
    contentY.value = withDelay(500, withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) }));
  }, []);

  const emojiStyle = useAnimatedStyle(() => ({ transform: [{ scale: emojiScale.value }] }));
  const contentStyle = useAnimatedStyle(() => ({ opacity: contentOp.value, transform: [{ translateY: contentY.value }] }));

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.orb, { backgroundColor: Colors.primary }]} />

      <Animated.Text style={[styles.emoji, emojiStyle]}>⏰</Animated.Text>

      <Animated.View style={[styles.content, contentStyle]}>
        <Text style={[styles.title, { color: text }]}>Your free trial has ended</Text>
        <Text style={[styles.subtitle, { color: sub }]}>
          You've made great progress! Subscribe now to keep your streak going and unlock all AI features.
        </Text>

        {/* Progress teaser */}
        <View style={[styles.progressCard, { backgroundColor: surface, borderColor: border }]}>
          <Text style={[styles.progressTitle, { color: text }]}>Your 7-day highlights</Text>
          {[
            { emoji: '🔥', label: 'Calories tracked', value: '12,450 cal' },
            { emoji: '💪', label: 'Workouts logged', value: '4 sessions' },
            { emoji: '📊', label: 'Goal progress', value: '18%' },
          ].map((s) => (
            <View key={s.label} style={styles.statRow}>
              <Text style={styles.statEmoji}>{s.emoji}</Text>
              <Text style={[styles.statLabel, { color: sub }]}>{s.label}</Text>
              <Text style={[styles.statValue, { color: Colors.primary }]}>{s.value}</Text>
            </View>
          ))}
        </View>

        <PrimaryButton label="Continue My Journey 🚀" onPress={() => router.push('/(onboarding)/paywall')} />

        <Text style={[styles.skip, { color: sub }]} onPress={() => router.replace('/(tabs)/home')}>
          Maybe later
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, alignItems: 'center', justifyContent: 'center', gap: 24, overflow: 'hidden' },
  orb: { position: 'absolute', width: width, height: width, borderRadius: width / 2, opacity: 0.08, top: -width * 0.3 },
  emoji: { fontSize: 72 },
  content: { width: '100%', gap: 16, alignItems: 'center' },
  title: { fontSize: 26, fontWeight: '800', letterSpacing: -0.5, textAlign: 'center' },
  subtitle: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  progressCard: { width: '100%', borderRadius: 20, borderWidth: 1, padding: 20, gap: 14 },
  progressTitle: { fontSize: 15, fontWeight: '700' },
  statRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  statEmoji: { fontSize: 16, width: 24 },
  statLabel: { flex: 1, fontSize: 14 },
  statValue: { fontSize: 14, fontWeight: '700' },
  skip: { fontSize: 13, textDecorationLine: 'underline' },
});
