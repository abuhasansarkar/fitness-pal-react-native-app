import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { Colors } from '../../constants/colors';

interface Props {
  title: string;
  subtitle?: string;
  center?: boolean;
}

export function StepTitle({ title, subtitle, center }: Props) {
  const isDark = useColorScheme() === 'dark';
  return (
    <View style={[styles.container, center && styles.center]}>
      <Text style={[styles.title, { color: isDark ? Colors.dark.text : Colors.light.text }, center && styles.textCenter]}>
        {title}
      </Text>
      {subtitle && (
        <Text style={[styles.sub, { color: isDark ? Colors.dark.textSecondary : Colors.light.textSecondary }, center && styles.textCenter]}>
          {subtitle}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 24 },
  center: { alignItems: 'center' },
  textCenter: { textAlign: 'center' },
  title: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5, lineHeight: 34 },
  sub: { fontSize: 15, marginTop: 8, lineHeight: 22 },
});
