import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { Colors } from '../../constants/colors';
export default function ProgressScreen() {
  const isDark = useColorScheme() === 'dark';
  return (
    <View style={[styles.c, { backgroundColor: isDark ? Colors.dark.background : Colors.light.background }]}>
      <Text style={[styles.t, { color: isDark ? Colors.dark.text : Colors.light.text }]}>Progress</Text>
    </View>
  );
}
const styles = StyleSheet.create({ c: { flex: 1, alignItems: 'center', justifyContent: 'center' }, t: { fontSize: 28, fontWeight: '700' } });
