import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, useColorScheme, ViewStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { Colors } from '../../constants/colors';

interface Props {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'outline' | 'ghost';
  style?: ViewStyle;
}

export function PrimaryButton({ label, onPress, disabled, loading, variant = 'primary', style }: Props) {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const isDark = useColorScheme() === 'dark';

  const bg = variant === 'primary'
    ? Colors.primary
    : variant === 'outline'
    ? 'transparent'
    : 'transparent';

  const borderColor = variant === 'outline'
    ? Colors.primary
    : 'transparent';

  const labelColor = variant === 'primary'
    ? '#FFFFFF'
    : Colors.primary;

  return (
    <Animated.View style={[animStyle, style]}>
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.85}
        onPressIn={() => { scale.value = withTiming(0.97, { duration: 80 }); }}
        onPressOut={() => { scale.value = withTiming(1, { duration: 120 }); }}
        style={[
          styles.btn,
          { backgroundColor: bg, borderColor, borderWidth: variant === 'outline' ? 1.5 : 0 },
          (disabled || loading) && styles.disabled,
        ]}
      >
        {loading
          ? <ActivityIndicator color={labelColor} size="small" />
          : <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
        }
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  label: { fontSize: 16, fontWeight: '700', letterSpacing: 0.2 },
  disabled: { opacity: 0.45 },
});
