import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { PrimaryButton } from '../../components/ui/PrimaryButton';

export default function VerifyEmailScreen() {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const inputs = useRef<(TextInput | null)[]>([]);

  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const bg = isDark ? Colors.dark.background : Colors.light.background;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;

  const handleChange = (val: string, idx: number) => {
    const next = [...code];
    next[idx] = val;
    setCode(next);
    if (val && idx < 5) inputs.current[idx + 1]?.focus();
  };

  const handleVerify = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); router.replace('/(tabs)/home'); }, 1000);
  };

  const filled = code.every((c) => c !== '');

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.back}>
        <Text style={[styles.backText, { color: text }]}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.container}>
        <Text style={styles.emailEmoji}>📬</Text>
        <Text style={[styles.title, { color: text }]}>Verify your email</Text>
        <Text style={[styles.subtitle, { color: sub }]}>
          Enter the 6-digit code we sent to your email address.
        </Text>

        <View style={styles.codeRow}>
          {code.map((c, i) => (
            <TextInput
              key={i}
              ref={(r) => { inputs.current[i] = r; }}
              value={c}
              onChangeText={(v) => handleChange(v.slice(-1), i)}
              keyboardType="number-pad"
              maxLength={1}
              style={[styles.codeInput, {
                backgroundColor: surface,
                color: text,
                borderColor: c ? Colors.primary : border,
              }]}
            />
          ))}
        </View>

        <PrimaryButton label="Verify Email" onPress={handleVerify} loading={loading} disabled={!filled} />

        <TouchableOpacity style={styles.resend}>
          <Text style={[styles.resendText, { color: sub }]}>
            Didn't receive it?{' '}
            <Text style={{ color: Colors.primary, fontWeight: '700' }}>Resend code</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  back: { paddingHorizontal: 24, paddingTop: 16 },
  backText: { fontSize: 16 },
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 40, gap: 20, alignItems: 'center' },
  emailEmoji: { fontSize: 56 },
  title: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5, textAlign: 'center' },
  subtitle: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  codeRow: { flexDirection: 'row', gap: 10 },
  codeInput: { width: 48, height: 56, borderRadius: 14, borderWidth: 2, textAlign: 'center', fontSize: 22, fontWeight: '700' },
  resend: { marginTop: 8 },
  resendText: { fontSize: 14 },
});
