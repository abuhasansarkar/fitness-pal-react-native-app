import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, useColorScheme } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { Colors } from '../../constants/colors';

interface Props {
  label: string;
  sublabel?: string;
  emoji?: string;
  selected: boolean;
  onPress: () => void;
  fullWidth?: boolean;
}

export function SelectCard({ label, sublabel, emoji, selected, onPress, fullWidth }: Props) {
  const isDark = useColorScheme() === 'dark';
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const bg = selected
    ? 'rgba(124,92,255,0.15)'
    : isDark ? Colors.dark.surface : Colors.light.surface;
  const border = selected ? Colors.primary : isDark ? Colors.dark.border : Colors.light.border;

  return (
    <Animated.View style={[animStyle, fullWidth && styles.full]}>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        onPressIn={() => { scale.value = withTiming(0.97, { duration: 80 }); }}
        onPressOut={() => { scale.value = withTiming(1, { duration: 120 }); }}
        style={[styles.card, { backgroundColor: bg, borderColor: border }, fullWidth && styles.fullCard]}
      >
        {emoji && <Text style={styles.emoji}>{emoji}</Text>}
        <View style={styles.textCol}>
          <Text style={[styles.label, { color: isDark ? Colors.dark.text : Colors.light.text }]}>{label}</Text>
          {sublabel && <Text style={[styles.sub, { color: isDark ? Colors.dark.textSecondary : Colors.light.textSecondary }]}>{sublabel}</Text>}
        </View>
        {selected && <View style={styles.check}><Text style={styles.checkMark}>✓</Text></View>}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  full: { width: '100%' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  fullCard: { width: '100%' },
  emoji: { fontSize: 24, width: 32, textAlign: 'center' },
  textCol: { flex: 1 },
  label: { fontSize: 15, fontWeight: '600' },
  sub: { fontSize: 12, marginTop: 2 },
  check: {
    width: 22, height: 22, borderRadius: 11,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  checkMark: { color: '#fff', fontSize: 12, fontWeight: '700' },
});
