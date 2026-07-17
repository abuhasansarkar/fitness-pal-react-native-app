import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  useColorScheme, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/colors';
import { PrimaryButton } from '../../components/ui/PrimaryButton';

function InputField({
  label, value, onChangeText, placeholder, secureTextEntry, keyboardType, autoCapitalize,
}: any) {
  const isDark = useColorScheme() === 'dark';
  const [focused, setFocused] = useState(false);
  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  return (
    <View style={styles.fieldWrap}>
      <Text style={[styles.fieldLabel, { color: sub }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={sub}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize ?? 'none'}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[styles.input, {
          backgroundColor: surface,
          color: text,
          borderColor: focused ? Colors.primary : isDark ? Colors.dark.border : Colors.light.border,
        }]}
      />
    </View>
  );
}

export default function RegisterScreen() {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const text = isDark ? Colors.dark.text : Colors.light.text;
  const sub = isDark ? Colors.dark.textSecondary : Colors.light.textSecondary;
  const bg = isDark ? Colors.dark.background : Colors.light.background;
  const surface = isDark ? Colors.dark.surface : Colors.light.surface;
  const border = isDark ? Colors.dark.border : Colors.light.border;

  const handleRegister = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)/home');
    }, 1200);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={{ backgroundColor: bg }} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Trial badge */}
        <View style={styles.trialBadge}>
          <Text style={styles.trialBadgeText}>🎉 7-Day Free Trial Active</Text>
        </View>

        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: text }]}>Create your account</Text>
          <Text style={[styles.subtitle, { color: sub }]}>
            Save your personalized plan and start tracking
          </Text>
        </View>

        {/* Social auth */}
        <View style={styles.socialRow}>
          {[
            { emoji: '🍎', label: 'Apple' },
            { emoji: '🔵', label: 'Google' },
          ].map((s) => (
            <TouchableOpacity
              key={s.label}
              activeOpacity={0.8}
              style={[styles.socialBtn, { backgroundColor: surface, borderColor: border }]}
            >
              <Text style={styles.socialEmoji}>{s.emoji}</Text>
              <Text style={[styles.socialLabel, { color: text }]}>Continue with {s.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={[styles.dividerLine, { backgroundColor: border }]} />
          <Text style={[styles.dividerText, { color: sub }]}>or</Text>
          <View style={[styles.dividerLine, { backgroundColor: border }]} />
        </View>

        {/* Form */}
        <View style={styles.form}>
          <InputField label="Full Name" value={name} onChangeText={setName} placeholder="John Doe" autoCapitalize="words" />
          <InputField label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" />
          <InputField label="Password" value={password} onChangeText={setPassword} placeholder="Min. 8 characters" secureTextEntry />
        </View>

        <PrimaryButton
          label="Create Account & Start Free Trial"
          onPress={handleRegister}
          loading={loading}
          disabled={!name || !email || !password}
        />

        <TouchableOpacity onPress={() => router.push('/(auth)/login')} style={styles.loginLink}>
          <Text style={[styles.loginText, { color: sub }]}>
            Already have an account?{' '}
            <Text style={{ color: Colors.primary, fontWeight: '700' }}>Sign In</Text>
          </Text>
        </TouchableOpacity>

        <Text style={[styles.legal, { color: sub }]}>
          By creating an account you agree to our{' '}
          <Text style={{ color: Colors.primary }}>Terms of Service</Text> and{' '}
          <Text style={{ color: Colors.primary }}>Privacy Policy</Text>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 48, gap: 20 },
  trialBadge: {
    alignSelf: 'center', backgroundColor: 'rgba(0,210,255,0.15)',
    borderWidth: 1, borderColor: Colors.secondary,
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
  },
  trialBadgeText: { color: Colors.secondary, fontSize: 13, fontWeight: '700' },
  header: { gap: 8 },
  title: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  socialRow: { gap: 10 },
  socialBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 14, borderRadius: 14, borderWidth: 1, gap: 10 },
  socialEmoji: { fontSize: 18 },
  socialLabel: { fontSize: 15, fontWeight: '600' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { fontSize: 13 },
  form: { gap: 14 },
  fieldWrap: { gap: 6 },
  fieldLabel: { fontSize: 13, fontWeight: '600', letterSpacing: 0.2 },
  input: { height: 52, borderRadius: 14, borderWidth: 1.5, paddingHorizontal: 16, fontSize: 15 },
  loginLink: { alignItems: 'center' },
  loginText: { fontSize: 14 },
  legal: { fontSize: 11, textAlign: 'center', lineHeight: 17 },
});
