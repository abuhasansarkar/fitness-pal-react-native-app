import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, useColorScheme } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay, Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { PrimaryButton } from '../../components/ui/PrimaryButton';

const { width, height } = Dimensions.get('window');

const FEATURES = [
  { emoji: '🤖', title: 'AI-Powered Tracking', sub: 'Snap a photo, get instant nutrition data' },
  { emoji: '🎯', title: 'Personalized Goals', sub: 'Plans built around your body & lifestyle' },
  { emoji: '📊', title: 'Smart Insights', sub: 'Weekly reports that actually make sense' },
];

export default function WelcomeScreen() {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? Colors.dark.background : Colors.light.background;
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;

  const titleOp = useSharedValue(0);
  const titleY = useSharedValue(30);
  const cardsOp = useSharedValue(0);
  const cardsY = useSharedValue(40);
  const btnOp = useSharedValue(0);

  useEffect(() => {
    titleOp.value = withTiming(1, { duration: 600 });
    titleY.value = withTiming(0, { duration: 600, easing: Easing.out(Easing.cubic) });
    cardsOp.value = withDelay(200, withTiming(1, { duration: 600 }));
    cardsY.value = withDelay(200, withTiming(0, { duration: 600, easing: Easing.out(Easing.cubic) }));
    btnOp.value = withDelay(500, withTiming(1, { duration: 500 }));
  }, []);

  const titleStyle = useAnimatedStyle(() => ({ opacity: titleOp.value, transform: [{ translateY: titleY.value }] }));
  const cardsStyle = useAnimatedStyle(() => ({ opacity: cardsOp.value, transform: [{ translateY: cardsY.value }] }));
  const btnStyle = useAnimatedStyle(() => ({ opacity: btnOp.value }));

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      {/* Orbs */}
      <View style={[styles.orb1, { backgroundColor: Colors.primary }]} />
      <View style={[styles.orb2, { backgroundColor: Colors.secondary }]} />

      <Animated.View style={[styles.hero, titleStyle]}>
        <View style={styles.logoMini}>
          <Text style={styles.logoEmoji}>⚡</Text>
        </View>
        <Text style={[styles.appName, { color: text }]}>
          Fitness<Text style={{ color: Colors.primary }}>Pal</Text>
          <Text style={{ color: Colors.secondary, fontWeight: '300' }}> AI</Text>
        </Text>
        <Text style={[styles.tagline, { color: sub }]}>
          Your intelligent nutrition & fitness companion
        </Text>
      </Animated.View>

      <Animated.View style={[styles.cards, cardsStyle]}>
        {FEATURES.map((f, i) => (
          <View key={i} style={[styles.featureCard, {
            backgroundColor: isDark ? Colors.dark.surface : Colors.light.surface,
            borderColor: isDark ? Colors.dark.border : Colors.light.border,
          }]}>
            <Text style={styles.featureEmoji}>{f.emoji}</Text>
            <View style={styles.featureText}>
              <Text style={[styles.featureTitle, { color: text }]}>{f.title}</Text>
              <Text style={[styles.featureSub, { color: sub }]}>{f.sub}</Text>
            </View>
          </View>
        ))}
      </Animated.View>

      <Animated.View style={[styles.btnWrap, btnStyle]}>
        <PrimaryButton label="Get Started — It's Free" onPress={() => router.push('/(onboarding)/sex')} />
        <Text style={[styles.terms, { color: sub }]}>
          By continuing you agree to our{' '}
          <Text style={{ color: Colors.primary }}>Terms</Text> &{' '}
          <Text style={{ color: Colors.primary }}>Privacy Policy</Text>
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, justifyContent: 'space-between', paddingTop: 80, paddingBottom: 48, overflow: 'hidden' },
  orb1: { position: 'absolute', width: width * 0.7, height: width * 0.7, borderRadius: width * 0.35, opacity: 0.12, top: -width * 0.2, right: -width * 0.2 },
  orb2: { position: 'absolute', width: width * 0.6, height: width * 0.6, borderRadius: width * 0.3, opacity: 0.1, bottom: height * 0.1, left: -width * 0.2 },
  hero: { alignItems: 'center', gap: 12 },
  logoMini: { width: 72, height: 72, borderRadius: 20, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', shadowColor: Colors.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 12 },
  logoEmoji: { fontSize: 32 },
  appName: { fontSize: 36, fontWeight: '700', letterSpacing: -1 },
  tagline: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  cards: { gap: 12 },
  featureCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, borderWidth: 1, gap: 14 },
  featureEmoji: { fontSize: 28 },
  featureText: { flex: 1 },
  featureTitle: { fontSize: 15, fontWeight: '600' },
  featureSub: { fontSize: 13, marginTop: 2 },
  btnWrap: { gap: 14 },
  terms: { fontSize: 12, textAlign: 'center', lineHeight: 18 },
});
