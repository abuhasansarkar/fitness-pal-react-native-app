import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { PrimaryButton } from '../../components/ui/PrimaryButton';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const bg = isDark ? Colors.dark.background : Colors.light.background;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;

  const handleSend = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1000);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.back}>
        <Text style={[styles.backText, { color: text }]}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.container}>
        {sent ? (
          <View style={styles.successBlock}>
            <Text style={styles.successEmoji}>📧</Text>
            <Text style={[styles.title, { color: text }]}>Check your email</Text>
            <Text style={[styles.subtitle, { color: sub }]}>
              We sent a reset link to{'\n'}<Text style={{ color: Colors.primary }}>{email}</Text>
            </Text>
            <PrimaryButton label="Back to Sign In" onPress={() => router.replace('/(auth)/login')} />
          </View>
        ) : (
          <>
            <Text style={styles.lockEmoji}>🔐</Text>
            <Text style={[styles.title, { color: text }]}>Forgot password?</Text>
            <Text style={[styles.subtitle, { color: sub }]}>
              Enter your email and we'll send you a reset link.
            </Text>
            <View style={styles.fieldWrap}>
              <Text style={[styles.fieldLabel, { color: sub }]}>Email address</Text>
              <TextInput
                value={email} onChangeText={setEmail}
                placeholder="you@example.com" placeholderTextColor={sub}
                keyboardType="email-address" autoCapitalize="none"
                style={[styles.input, { backgroundColor: surface, color: text, borderColor: border }]}
              />
            </View>
            <PrimaryButton label="Send Reset Link" onPress={handleSend} loading={loading} disabled={!email} />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  back: { paddingHorizontal: 24, paddingTop: 16 },
  backText: { fontSize: 16 },
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 40, gap: 20 },
  successBlock: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  successEmoji: { fontSize: 64 },
  lockEmoji: { fontSize: 48 },
  title: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  fieldWrap: { gap: 6 },
  fieldLabel: { fontSize: 13, fontWeight: '600' },
  input: { height: 52, borderRadius: 14, borderWidth: 1.5, paddingHorizontal: 16, fontSize: 15 },
});
