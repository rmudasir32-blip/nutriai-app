import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  FadeInUp,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../components/Screen';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors, radius } from '../theme';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';

export const SplashScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    return () => {};
  }, []);

  return (
    <Screen noPadding>
      <LinearGradient
        colors={['#0B0F0E', '#0E1714', '#0B0F0E']}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.wrap}>
        <Animated.View
          entering={FadeInDown.duration(700).easing(Easing.out(Easing.cubic))}
          style={styles.headerRow}
        >
          <View style={styles.premiumBadge}>
            <Ionicons name="diamond" size={12} color={colors.premiumGold} />
            <Text style={styles.premiumText}>Premium</Text>
          </View>
          <Ionicons name="notifications-outline" size={20} color={colors.text} />
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(80).duration(700)}
          style={styles.center}
        >
          <Text style={styles.brand}>NutriAI</Text>
          <Text style={styles.tagline}>Smart Nutrition</Text>
          <Text style={styles.tagline}>Real Results.</Text>

          <Animated.View
            entering={FadeIn.delay(280).duration(700)}
            style={styles.heroWrap}
          >
            <LinearGradient
              colors={[colors.greenGlow, 'transparent']}
              style={styles.heroGlow}
            />
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?w=600&q=80' }}
              style={styles.hero}
            />
          </Animated.View>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(420).duration(700)}
          style={styles.bottom}
        >
          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="sparkles" size={16} color={colors.green} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.featureTitle}>Your AI Nutritionist</Text>
              <Text style={styles.featureDesc}>
                Personalized plans, smart tracking and real-time guidance
              </Text>
            </View>
          </View>

          <PrimaryButton
            label="Get Started"
            onPress={() => nav.navigate('Onboarding')}
          />
          <Text style={styles.signin}>
            Already have an account? <Text style={styles.signinLink}>Log in</Text>
          </Text>
        </Animated.View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  wrap: { flex: 1, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 20 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.card,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  premiumText: { color: colors.premiumGold, fontSize: 11, fontWeight: '700' },
  center: { flex: 1, alignItems: 'flex-start', justifyContent: 'center' },
  brand: {
    color: colors.text,
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  tagline: { color: colors.textMuted, fontSize: 16, fontWeight: '500', marginTop: 2 },
  heroWrap: {
    marginTop: 36,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroGlow: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 160,
    top: -30,
    left: -50,
  },
  hero: { width: 240, height: 240, borderRadius: 24 },
  bottom: { gap: 14 },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    gap: 12,
  },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTitle: { color: colors.text, fontSize: 14, fontWeight: '700' },
  featureDesc: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  signin: { textAlign: 'center', color: colors.textMuted, fontSize: 13 },
  signinLink: { color: colors.green, fontWeight: '700' },
});
