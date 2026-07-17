import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  useColorScheme,
  StatusBar,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withRepeat,
  withSequence,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { Colors } from '../../constants/colors';

SplashScreen.preventAutoHideAsync();

const { width, height } = Dimensions.get('window');

const DURATION = 2000;

export default function SplashScreenPage() {
  const router = useRouter();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  // Animation values
  const logoScale = useSharedValue(0.3);
  const logoOpacity = useSharedValue(0);
  const logoRotate = useSharedValue(-15);
  const taglineOpacity = useSharedValue(0);
  const taglineY = useSharedValue(20);
  const loaderOpacity = useSharedValue(0);
  const loaderProgress = useSharedValue(0);
  const orb1X = useSharedValue(-width * 0.3);
  const orb1Y = useSharedValue(-height * 0.2);
  const orb2X = useSharedValue(width * 0.3);
  const orb2Y = useSharedValue(height * 0.3);
  const glowPulse = useSharedValue(0.6);

  useEffect(() => {
    SplashScreen.hideAsync();

    // Gradient orbs movement
    orb1X.value = withRepeat(
      withSequence(
        withTiming(width * 0.1, { duration: 3000, easing: Easing.inOut(Easing.sin) }),
        withTiming(-width * 0.3, { duration: 3000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
    orb1Y.value = withRepeat(
      withSequence(
        withTiming(height * 0.1, { duration: 4000, easing: Easing.inOut(Easing.sin) }),
        withTiming(-height * 0.2, { duration: 4000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
    orb2X.value = withRepeat(
      withSequence(
        withTiming(-width * 0.1, { duration: 3500, easing: Easing.inOut(Easing.sin) }),
        withTiming(width * 0.3, { duration: 3500, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
    orb2Y.value = withRepeat(
      withSequence(
        withTiming(-height * 0.1, { duration: 4500, easing: Easing.inOut(Easing.sin) }),
        withTiming(height * 0.3, { duration: 4500, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    // Logo entrance
    logoScale.value = withTiming(1, {
      duration: 800,
      easing: Easing.out(Easing.back(1.5)),
    });
    logoOpacity.value = withTiming(1, { duration: 600 });
    logoRotate.value = withTiming(0, { duration: 800, easing: Easing.out(Easing.back(1.2)) });

    // Glow pulse
    glowPulse.value = withDelay(
      400,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.sin) }),
          withTiming(0.6, { duration: 1200, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      )
    );

    // Tagline entrance
    taglineOpacity.value = withDelay(500, withTiming(1, { duration: 600 }));
    taglineY.value = withDelay(500, withTiming(0, { duration: 600, easing: Easing.out(Easing.cubic) }));

    // Loader
    loaderOpacity.value = withDelay(800, withTiming(1, { duration: 400 }));
    loaderProgress.value = withDelay(
      900,
      withTiming(1, { duration: DURATION - 200, easing: Easing.inOut(Easing.cubic) })
    );

    // Navigate after animation
    const timer = setTimeout(() => {
      router.replace('/(onboarding)/welcome');
    }, DURATION + 800);

    return () => clearTimeout(timer);
  }, []);

  // Animated styles
  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [
      { scale: logoScale.value },
      { rotate: `${logoRotate.value}deg` },
    ],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowPulse.value,
    transform: [{ scale: interpolate(glowPulse.value, [0.6, 1], [1, 1.15]) }],
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
    transform: [{ translateY: taglineY.value }],
  }));

  const loaderContainerStyle = useAnimatedStyle(() => ({
    opacity: loaderOpacity.value,
  }));

  const loaderBarStyle = useAnimatedStyle(() => ({
    width: `${loaderProgress.value * 100}%`,
  }));

  const orb1Style = useAnimatedStyle(() => ({
    transform: [{ translateX: orb1X.value }, { translateY: orb1Y.value }],
  }));

  const orb2Style = useAnimatedStyle(() => ({
    transform: [{ translateX: orb2X.value }, { translateY: orb2Y.value }],
  }));

  const bg = isDark ? Colors.dark.background : Colors.light.background;
  const textColor = isDark ? '#FFFFFF' : '#0A0A0F';
  const subtextColor = isDark ? 'rgba(255,255,255,0.5)' : 'rgba(10,10,15,0.5)';

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />

      {/* Animated gradient orbs */}
      <Animated.View style={[styles.orb1, orb1Style]} />
      <Animated.View style={[styles.orb2, orb2Style]} />

      {/* Center content */}
      <View style={styles.center}>

        {/* Logo glow */}
        <Animated.View style={[styles.glowRing, glowStyle]} />

        {/* Logo container */}
        <Animated.View style={[styles.logoContainer, logoStyle]}>
          <View style={styles.logoInner}>
            {/* AI brain icon — pure SVG-like shapes */}
            <View style={styles.logoIconWrapper}>
              {/* Outer ring */}
              <View style={styles.logoRingOuter} />
              {/* Inner hexagon-like shape */}
              <View style={styles.logoHex}>
                <Text style={styles.logoEmoji}>⚡</Text>
              </View>
              {/* Orbit dot 1 */}
              <View style={[styles.orbitDot, styles.orbitDot1]} />
              {/* Orbit dot 2 */}
              <View style={[styles.orbitDot, styles.orbitDot2]} />
            </View>
          </View>
        </Animated.View>

        {/* App name */}
        <Animated.View style={[styles.nameContainer, logoStyle]}>
          <Text style={[styles.appName, { color: textColor }]}>
            Fitness
            <Text style={styles.appNameAccent}>Pal</Text>
            <Text style={[styles.appNameAI, { color: Colors.secondary }]}> AI</Text>
          </Text>
        </Animated.View>

        {/* Tagline */}
        <Animated.View style={taglineStyle}>
          <Text style={[styles.tagline, { color: subtextColor }]}>
            Your intelligent nutrition & fitness companion
          </Text>
        </Animated.View>

        {/* Divider dots */}
        <Animated.View style={[styles.dotsRow, taglineStyle]}>
          {[Colors.primary, Colors.secondary, Colors.primary].map((c, i) => (
            <View key={i} style={[styles.dot, { backgroundColor: c, opacity: i === 1 ? 1 : 0.4 }]} />
          ))}
        </Animated.View>
      </View>

      {/* Bottom loader */}
      <Animated.View style={[styles.loaderWrapper, loaderContainerStyle]}>
        <View style={[styles.loaderTrack, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }]}>
          <Animated.View style={[styles.loaderBar, loaderBarStyle]} />
        </View>
        <Text style={[styles.loaderText, { color: subtextColor }]}>
          Initializing AI engine...
        </Text>
      </Animated.View>

      {/* Version */}
      <Text style={[styles.version, { color: subtextColor }]}>v1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  // Gradient orbs
  orb1: {
    position: 'absolute',
    width: width * 0.85,
    height: width * 0.85,
    borderRadius: width * 0.425,
    backgroundColor: Colors.primary,
    opacity: 0.18,
    top: -height * 0.05,
    left: -width * 0.2,
  },
  orb2: {
    position: 'absolute',
    width: width * 0.75,
    height: width * 0.75,
    borderRadius: width * 0.375,
    backgroundColor: Colors.secondary,
    opacity: 0.14,
    bottom: -height * 0.05,
    right: -width * 0.2,
  },
  // Center
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Glow
  glowRing: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: Colors.primary,
    opacity: 0.2,
  },
  // Logo
  logoContainer: {
    marginBottom: 24,
  },
  logoInner: {
    width: 110,
    height: 110,
    borderRadius: 32,
    backgroundColor: 'rgba(124,92,255,0.15)',
    borderWidth: 1.5,
    borderColor: 'rgba(124,92,255,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 20,
  },
  logoIconWrapper: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoRingOuter: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: Colors.primary,
    opacity: 0.5,
  },
  logoHex: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 12,
  },
  logoEmoji: {
    fontSize: 26,
  },
  orbitDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  orbitDot1: {
    backgroundColor: Colors.secondary,
    top: 2,
    right: 2,
    shadowColor: Colors.secondary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 6,
  },
  orbitDot2: {
    backgroundColor: Colors.primary,
    bottom: 2,
    left: 2,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 6,
  },
  // App name
  nameContainer: {
    marginBottom: 10,
  },
  appName: {
    fontSize: 38,
    fontWeight: '700',
    letterSpacing: -1,
  },
  appNameAccent: {
    color: Colors.primary,
  },
  appNameAI: {
    fontSize: 28,
    fontWeight: '300',
    letterSpacing: 2,
  },
  // Tagline
  tagline: {
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: 0.2,
    textAlign: 'center',
    maxWidth: 260,
    lineHeight: 20,
  },
  // Dots
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 16,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  // Loader
  loaderWrapper: {
    position: 'absolute',
    bottom: 80,
    alignItems: 'center',
    width: width * 0.55,
  },
  loaderTrack: {
    width: '100%',
    height: 3,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 12,
  },
  loaderBar: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 4,
  },
  loaderText: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  // Version
  version: {
    position: 'absolute',
    bottom: 48,
    fontSize: 11,
    fontWeight: '400',
    letterSpacing: 1,
  },
});
