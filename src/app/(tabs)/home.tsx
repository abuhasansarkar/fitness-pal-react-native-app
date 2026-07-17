import React, { useEffect } from 'react';
import {
  View, Text, StyleSheet, useColorScheme, ScrollView,
  StatusBar, TouchableOpacity, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay, Easing,
} from 'react-native-reanimated';
import { useOnboardingStore } from '../../store/onboarding.store';
import { Colors } from '../../constants/colors';

const { width } = Dimensions.get('window');

function CalorieRing({ consumed, goal }: { consumed: number; goal: number }) {
  const isDark = useColorScheme() === 'dark';
  const pct = Math.min(consumed / goal, 1);
  const remaining = goal - consumed;
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;

  return (
    <View style={styles.ringWrap}>
      <View style={[styles.ringOuter, { borderColor: isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated }]}>
        <View style={[styles.ringFill, { borderColor: Colors.primary, opacity: pct }]} />
        <View style={styles.ringCenter}>
          <Text style={[styles.ringValue, { color: text }]}>{consumed}</Text>
          <Text style={[styles.ringLabel, { color: sub }]}>consumed</Text>
          <Text style={[styles.ringGoal, { color: Colors.primary }]}>/ {goal}</Text>
        </View>
      </View>
      <Text style={[styles.ringRemaining, { color: sub }]}>{remaining} cal remaining</Text>
    </View>
  );
}

function MacroBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const isDark = useColorScheme() === 'dark';
  const pct = Math.min(value / max, 1);
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const trackBg = isDark ? Colors.dark.surfaceElevated : Colors.light.surfaceElevated;
  const progress = useSharedValue(0);
  useEffect(() => { progress.value = withDelay(300, withTiming(pct, { duration: 800, easing: Easing.out(Easing.cubic) })); }, []);
  const barStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));
  return (
    <View style={styles.macroRow}>
      <Text style={[styles.macroLabel, { color: sub }]}>{label}</Text>
      <View style={[styles.macroTrack, { backgroundColor: trackBg }]}>
        <Animated.View style={[styles.macroFill, { backgroundColor: color }, barStyle]} />
      </View>
      <Text style={[styles.macroVal, { color: text }]}>{value}g</Text>
    </View>
  );
}

export default function HomeScreen() {
  const isDark = useColorScheme() === 'dark';
  const { data } = useOnboardingStore();
  const bg = isDark ? Colors.dark.background : Colors.light.background;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;

  const headerOp = useSharedValue(0);
  const headerY = useSharedValue(-20);
  useEffect(() => {
    headerOp.value = withTiming(1, { duration: 500 });
    headerY.value = withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) });
  }, []);
  const headerStyle = useAnimatedStyle(() => ({ opacity: headerOp.value, transform: [{ translateY: headerY.value }] }));

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor="transparent" translucent />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <Animated.View style={[styles.header, headerStyle]}>
          <View>
            <Text style={[styles.greeting, { color: sub }]}>Good morning 👋</Text>
            <Text style={[styles.date, { color: text }]}>{today}</Text>
          </View>
          <View style={styles.avatarWrap}>
            <View style={[styles.avatar, { backgroundColor: Colors.primary }]}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <View style={styles.trialDot} />
          </View>
        </Animated.View>

        {/* Trial banner */}
        <View style={[styles.trialBanner, { backgroundColor: 'rgba(0,210,255,0.1)', borderColor: Colors.secondary }]}>
          <Text style={styles.trialEmoji}>⏳</Text>
          <Text style={[styles.trialText, { color: text }]}>
            <Text style={{ color: Colors.secondary, fontWeight: '700' }}>6 days</Text> left in your free trial
          </Text>
          <TouchableOpacity style={styles.upgradeBtn}>
            <Text style={styles.upgradeBtnText}>Upgrade</Text>
          </TouchableOpacity>
        </View>

        {/* Calorie ring */}
        <View style={[styles.card, { backgroundColor: surface, borderColor: border }]}>
          <Text style={[styles.cardTitle, { color: text }]}>Today's Calories</Text>
          <CalorieRing consumed={820} goal={data.dailyCalorieGoal || 1800} />
        </View>

        {/* Macros */}
        <View style={[styles.card, { backgroundColor: surface, borderColor: border }]}>
          <Text style={[styles.cardTitle, { color: text }]}>Macros</Text>
          <MacroBar label="Protein" value={62} max={data.dailyProteinGoal || 140} color="#FF6B9D" />
          <MacroBar label="Carbs" value={95} max={data.dailyCarbGoal || 180} color={Colors.secondary} />
          <MacroBar label="Fat" value={28} max={data.dailyFatGoal || 60} color="#FFB347" />
        </View>

        {/* Quick actions */}
        <View style={styles.quickRow}>
          {[
            { emoji: '📷', label: 'Scan Meal' },
            { emoji: '🔍', label: 'Search Food' },
            { emoji: '💧', label: 'Log Water' },
            { emoji: '🏋️', label: 'Log Workout' },
          ].map((a) => (
            <TouchableOpacity key={a.label} activeOpacity={0.8}
              style={[styles.quickCard, { backgroundColor: surface, borderColor: border }]}>
              <Text style={styles.quickEmoji}>{a.emoji}</Text>
              <Text style={[styles.quickLabel, { color: sub }]}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* AI Coach nudge */}
        <View style={[styles.aiCard, { backgroundColor: 'rgba(124,92,255,0.1)', borderColor: Colors.primary }]}>
          <Text style={styles.aiEmoji}>🤖</Text>
          <View style={styles.aiText}>
            <Text style={[styles.aiTitle, { color: text }]}>AI Coach says:</Text>
            <Text style={[styles.aiMsg, { color: sub }]}>
              You're 820 cal in — great start! Add a protein-rich lunch to hit your {data.dailyProteinGoal}g goal.
            </Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 100, gap: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { fontSize: 14, fontWeight: '500' },
  date: { fontSize: 20, fontWeight: '700', letterSpacing: -0.3 },
  avatarWrap: { position: 'relative' },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  trialDot: { position: 'absolute', top: 0, right: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.secondary, borderWidth: 2, borderColor: '#fff' },
  trialBanner: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 14, borderWidth: 1, gap: 10 },
  trialEmoji: { fontSize: 18 },
  trialText: { flex: 1, fontSize: 13 },
  upgradeBtn: { backgroundColor: Colors.secondary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  upgradeBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  card: { borderRadius: 20, borderWidth: 1, padding: 20, gap: 16 },
  cardTitle: { fontSize: 16, fontWeight: '700' },
  ringWrap: { alignItems: 'center', gap: 8 },
  ringOuter: { width: 160, height: 160, borderRadius: 80, borderWidth: 10, alignItems: 'center', justifyContent: 'center' },
  ringFill: { position: 'absolute', width: 160, height: 160, borderRadius: 80, borderWidth: 10 },
  ringCenter: { alignItems: 'center' },
  ringValue: { fontSize: 32, fontWeight: '800', letterSpacing: -1 },
  ringLabel: { fontSize: 12 },
  ringGoal: { fontSize: 13, fontWeight: '600' },
  ringRemaining: { fontSize: 13 },
  macroRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  macroLabel: { width: 52, fontSize: 12, fontWeight: '500' },
  macroTrack: { flex: 1, height: 8, borderRadius: 4, overflow: 'hidden' },
  macroFill: { height: '100%', borderRadius: 4 },
  macroVal: { width: 36, fontSize: 12, fontWeight: '600', textAlign: 'right' },
  quickRow: { flexDirection: 'row', gap: 10 },
  quickCard: { flex: 1, padding: 14, borderRadius: 16, borderWidth: 1, alignItems: 'center', gap: 6 },
  quickEmoji: { fontSize: 22 },
  quickLabel: { fontSize: 10, fontWeight: '600', textAlign: 'center' },
  aiCard: { flexDirection: 'row', gap: 12, padding: 16, borderRadius: 16, borderWidth: 1, alignItems: 'flex-start' },
  aiEmoji: { fontSize: 24 },
  aiText: { flex: 1, gap: 4 },
  aiTitle: { fontSize: 14, fontWeight: '700' },
  aiMsg: { fontSize: 13, lineHeight: 19 },
});
