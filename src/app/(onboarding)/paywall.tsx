import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, useColorScheme,
  ScrollView, Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay, Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { PrimaryButton } from '../../components/ui/PrimaryButton';

const { width } = Dimensions.get('window');

const PLANS = [
  {
    id: 'weekly',
    label: 'Weekly',
    price: '$4.99',
    per: 'per week',
    total: '',
    badge: '',
  },
  {
    id: 'monthly',
    label: 'Monthly',
    price: '$12.99',
    per: 'per month',
    total: 'Save 35%',
    badge: 'Popular',
  },
  {
    id: 'yearly',
    label: 'Yearly',
    price: '$59.99',
    per: 'per year',
    total: 'Save 75%',
    badge: 'Best Value',
  },
];

const FEATURES = [
  { emoji: '🤖', label: 'AI Meal Recognition', sub: 'Snap & track instantly' },
  { emoji: '📊', label: 'Advanced Analytics', sub: 'Weekly progress reports' },
  { emoji: '💬', label: 'AI Coach Chat', sub: 'Unlimited conversations' },
  { emoji: '🍽️', label: 'Custom Meal Plans', sub: 'Generated daily by AI' },
  { emoji: '🔄', label: 'Smart Adjustments', sub: 'Auto-adapts to your progress' },
  { emoji: '📱', label: 'Barcode Scanner', sub: '10M+ food database' },
  { emoji: '💧', label: 'Water & Sleep Tracking', sub: 'Full wellness suite' },
  { emoji: '🏋️', label: 'Workout Integration', sub: 'Sync with Apple Health' },
];

export default function PaywallScreen() {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';
  const [selected, setSelected] = useState('yearly');
  const [loading, setLoading] = useState(false);

  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;
  const bg = isDark ? Colors.dark.background : Colors.light.background;

  const headerOp = useSharedValue(0);
  const headerY = useSharedValue(24);
  const plansOp = useSharedValue(0);
  const featOp = useSharedValue(0);

  useEffect(() => {
    headerOp.value = withTiming(1, { duration: 500 });
    headerY.value = withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) });
    plansOp.value = withDelay(200, withTiming(1, { duration: 500 }));
    featOp.value = withDelay(400, withTiming(1, { duration: 500 }));
  }, []);

  const headerStyle = useAnimatedStyle(() => ({ opacity: headerOp.value, transform: [{ translateY: headerY.value }] }));
  const plansStyle = useAnimatedStyle(() => ({ opacity: plansOp.value }));
  const featStyle = useAnimatedStyle(() => ({ opacity: featOp.value }));

  const handleSubscribe = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/(auth)/register');
    }, 1200);
  };

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      {/* Orbs */}
      <View style={[styles.orb1, { backgroundColor: Colors.primary }]} />
      <View style={[styles.orb2, { backgroundColor: Colors.secondary }]} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <Animated.View style={[styles.header, headerStyle]}>
          <View style={styles.crownWrap}>
            <Text style={styles.crown}>👑</Text>
          </View>
          <Text style={[styles.title, { color: text }]}>Unlock FitnessPal AI</Text>
          <Text style={[styles.subtitle, { color: sub }]}>
            Start your <Text style={{ color: Colors.primary, fontWeight: '700' }}>7-day free trial</Text> — cancel anytime
          </Text>
        </Animated.View>

        {/* Plans */}
        <Animated.View style={[styles.plans, plansStyle]}>
          {PLANS.map((p) => (
            <TouchableOpacity
              key={p.id}
              onPress={() => setSelected(p.id)}
              activeOpacity={0.85}
              style={[styles.planCard, {
                backgroundColor: selected === p.id ? 'rgba(124,92,255,0.15)' : surface,
                borderColor: selected === p.id ? Colors.primary : border,
                borderWidth: selected === p.id ? 2 : 1,
              }]}
            >
              {p.badge ? (
                <View style={[styles.planBadge, { backgroundColor: p.id === 'yearly' ? Colors.secondary : Colors.primary }]}>
                  <Text style={styles.planBadgeText}>{p.badge}</Text>
                </View>
              ) : null}
              <View style={[styles.radio, { borderColor: selected === p.id ? Colors.primary : border }]}>
                {selected === p.id && <View style={styles.radioDot} />}
              </View>
              <View style={styles.planInfo}>
                <Text style={[styles.planLabel, { color: text }]}>{p.label}</Text>
                {p.total ? <Text style={[styles.planSave, { color: Colors.secondary }]}>{p.total}</Text> : null}
              </View>
              <View style={styles.planPriceCol}>
                <Text style={[styles.planPrice, { color: selected === p.id ? Colors.primary : text }]}>{p.price}</Text>
                <Text style={[styles.planPer, { color: sub }]}>{p.per}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Features */}
        <Animated.View style={[styles.featuresCard, { backgroundColor: surface, borderColor: border }, featStyle]}>
          <Text style={[styles.featTitle, { color: text }]}>Everything included:</Text>
          <View style={styles.featGrid}>
            {FEATURES.map((f) => (
              <View key={f.label} style={styles.featItem}>
                <Text style={styles.featEmoji}>{f.emoji}</Text>
                <View style={styles.featText}>
                  <Text style={[styles.featLabel, { color: text }]}>{f.label}</Text>
                  <Text style={[styles.featSub, { color: sub }]}>{f.sub}</Text>
                </View>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Social proof */}
        <Animated.View style={[styles.proof, featStyle]}>
          <Text style={styles.stars}>⭐⭐⭐⭐⭐</Text>
          <Text style={[styles.proofText, { color: sub }]}>
            "Lost 18 lbs in 3 months — the AI coach is incredible!"
          </Text>
          <Text style={[styles.proofAuthor, { color: sub }]}>— Sarah M., verified user</Text>
        </Animated.View>

        {/* CTA */}
        <View style={styles.ctaWrap}>
          <PrimaryButton
            label={`Start Free Trial — Then ${PLANS.find(p => p.id === selected)?.price}`}
            onPress={handleSubscribe}
            loading={loading}
          />
          <TouchableOpacity onPress={() => router.replace('/(auth)/register')}>
            <Text style={[styles.skip, { color: sub }]}>Continue without trial</Text>
          </TouchableOpacity>
          <Text style={[styles.legal, { color: sub }]}>
            Free for 7 days, then auto-renews. Cancel anytime in Settings.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, overflow: 'hidden' },
  orb1: { position: 'absolute', width: width * 0.8, height: width * 0.8, borderRadius: width * 0.4, opacity: 0.1, top: -width * 0.3, right: -width * 0.2 },
  orb2: { position: 'absolute', width: width * 0.6, height: width * 0.6, borderRadius: width * 0.3, opacity: 0.08, bottom: 0, left: -width * 0.2 },
  scroll: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 48, gap: 20 },
  header: { alignItems: 'center', gap: 10 },
  crownWrap: { width: 72, height: 72, borderRadius: 20, backgroundColor: 'rgba(124,92,255,0.15)', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: 'rgba(124,92,255,0.3)' },
  crown: { fontSize: 32 },
  title: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5, textAlign: 'center' },
  subtitle: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  plans: { gap: 10 },
  planCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, gap: 12, position: 'relative', overflow: 'hidden' },
  planBadge: { position: 'absolute', top: 0, right: 0, paddingHorizontal: 10, paddingVertical: 4, borderBottomLeftRadius: 10 },
  planBadgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  planInfo: { flex: 1 },
  planLabel: { fontSize: 16, fontWeight: '700' },
  planSave: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  planPriceCol: { alignItems: 'flex-end' },
  planPrice: { fontSize: 18, fontWeight: '800' },
  planPer: { fontSize: 11 },
  featuresCard: { borderRadius: 20, borderWidth: 1, padding: 20, gap: 16 },
  featTitle: { fontSize: 15, fontWeight: '700' },
  featGrid: { gap: 12 },
  featItem: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  featEmoji: { fontSize: 20, width: 28 },
  featText: { flex: 1 },
  featLabel: { fontSize: 14, fontWeight: '600' },
  featSub: { fontSize: 12, marginTop: 1 },
  proof: { alignItems: 'center', gap: 6 },
  stars: { fontSize: 18 },
  proofText: { fontSize: 14, textAlign: 'center', fontStyle: 'italic', lineHeight: 20 },
  proofAuthor: { fontSize: 12 },
  ctaWrap: { gap: 12 },
  skip: { fontSize: 13, textAlign: 'center', textDecorationLine: 'underline' },
  legal: { fontSize: 11, textAlign: 'center', lineHeight: 16 },
});
