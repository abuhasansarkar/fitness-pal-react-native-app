import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  useColorScheme, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { PrimaryButton } from '../../components/ui/PrimaryButton';

export default function LoginScreen() {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const bg = isDark ? Colors.dark.background : Colors.light.background;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)/home');
    }, 1000);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={{ backgroundColor: bg }} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Logo */}
        <View style={styles.logoWrap}>
          <View style={styles.logoBox}>
            <Text style={styles.logoEmoji}>⚡</Text>
          </View>
          <Text style={[styles.appName, { color: text }]}>
            Fitness<Text style={{ color: Colors.primary }}>Pal</Text>
            <Text style={{ color: Colors.secondary, fontWeight: '300' }}> AI</Text>
          </Text>
        </View>

        <View style={styles.header}>
          <Text style={[styles.title, { color: text }]}>Welcome back</Text>
          <Text style={[styles.subtitle, { color: sub }]}>Sign in to continue your journey</Text>
        </View>

        {/* Social */}
        <View style={styles.socialRow}>
          {[{ emoji: '🍎', label: 'Apple' }, { emoji: '🔵', label: 'Google' }].map((s) => (
            <TouchableOpacity key={s.label} activeOpacity={0.8}
              style={[styles.socialBtn, { backgroundColor: surface, borderColor: border }]}>
              <Text style={styles.socialEmoji}>{s.emoji}</Text>
              <Text style={[styles.socialLabel, { color: text }]}>{s.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.dividerRow}>
          <View style={[styles.divLine, { backgroundColor: border }]} />
          <Text style={[styles.divText, { color: sub }]}>or</Text>
          <View style={[styles.divLine, { backgroundColor: border }]} />
        </View>

        {/* Form */}
        <View style={styles.form}>
          <View style={styles.fieldWrap}>
            <Text style={[styles.fieldLabel, { color: sub }]}>Email</Text>
            <TextInput
              value={email} onChangeText={setEmail}
              placeholder="you@example.com" placeholderTextColor={sub}
              keyboardType="email-address" autoCapitalize="none"
              onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)}
              style={[styles.input, { backgroundColor: surface, color: text, borderColor: focusedField === 'email' ? Colors.primary : border }]}
            />
          </View>
          <View style={styles.fieldWrap}>
            <View style={styles.labelRow}>
              <Text style={[styles.fieldLabel, { color: sub }]}>Password</Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/forgot-password')}>
                <Text style={[styles.forgot, { color: Colors.primary }]}>Forgot?</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              value={password} onChangeText={setPassword}
              placeholder="Your password" placeholderTextColor={sub}
              secureTextEntry
              onFocus={() => setFocusedField('password')} onBlur={() => setFocusedField(null)}
              style={[styles.input, { backgroundColor: surface, color: text, borderColor: focusedField === 'password' ? Colors.primary : border }]}
            />
          </View>
        </View>

        <PrimaryButton label="Sign In" onPress={handleLogin} loading={loading} disabled={!email || !password} />

        <TouchableOpacity onPress={() => router.push('/(auth)/register')} style={styles.registerLink}>
          <Text style={[styles.registerText, { color: sub }]}>
            Don't have an account?{' '}
            <Text style={{ color: Colors.primary, fontWeight: '700' }}>Sign Up Free</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 24, paddingTop: 72, paddingBottom: 48, gap: 24 },
  logoWrap: { alignItems: 'center', gap: 10 },
  logoBox: { width: 64, height: 64, borderRadius: 18, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center', shadowColor: Colors.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 10 },
  logoEmoji: { fontSize: 28 },
  appName: { fontSize: 26, fontWeight: '700', letterSpacing: -0.5 },
  header: { gap: 6 },
  title: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5 },
  subtitle: { fontSize: 15 },
  socialRow: { flexDirection: 'row', gap: 10 },
  socialBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 14, borderRadius: 14, borderWidth: 1, gap: 8 },
  socialEmoji: { fontSize: 18 },
  socialLabel: { fontSize: 14, fontWeight: '600' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  divLine: { flex: 1, height: 1 },
  divText: { fontSize: 13 },
  form: { gap: 14 },
  fieldWrap: { gap: 6 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  fieldLabel: { fontSize: 13, fontWeight: '600' },
  forgot: { fontSize: 13, fontWeight: '600' },
  input: { height: 52, borderRadius: 14, borderWidth: 1.5, paddingHorizontal: 16, fontSize: 15 },
  registerLink: { alignItems: 'center' },
  registerText: { fontSize: 14 },
});
