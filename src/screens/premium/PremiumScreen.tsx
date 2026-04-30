import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useAppStore } from '../../store';
import { colors, radius, typography } from '../../theme';

const PERKS = [
  'AI meal recommendations',
  'Personalized meal plans',
  'Advanced analytics',
  'Custom recipes',
  'Priority support',
];

export const PremiumScreen: React.FC = () => {
  const nav = useNavigation();
  const togglePremium = useAppStore((s) => s.togglePremium);
  const [plan, setPlan] = useState<'monthly' | 'yearly'>('yearly');

  const subscribe = () => {
    togglePremium();
    nav.goBack();
  };

  return (
    <Screen scroll noPadding>
      <LinearGradient
        colors={['#1F1808', '#0B0F0E', '#0B0F0E']}
        style={StyleSheet.absoluteFill}
      />
      <View style={{ paddingHorizontal: 20 }}>
        <Header back title="" />

        <Animated.View entering={FadeIn.duration(450)} style={styles.heroWrap}>
          <View style={styles.diamond}>
            <Ionicons name="diamond" size={28} color={colors.premiumGold} />
          </View>
          <Text style={[typography.h1, { textAlign: 'center', marginTop: 12 }]}>NutriAI Premium</Text>
          <Text style={styles.sub}>Unlock your full potential</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(120).duration(500)} style={styles.perks}>
          {PERKS.map((p, i) => (
            <View key={p} style={styles.perkRow}>
              <Ionicons name="checkmark-circle" size={20} color={colors.green} />
              <Text style={styles.perkLabel}>{p}</Text>
            </View>
          ))}
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(220).duration(500)} style={styles.planRow}>
          <Pressable
            onPress={() => setPlan('monthly')}
            style={[styles.plan, plan === 'monthly' && styles.planActive]}
          >
            <Text style={styles.planLabel}>Monthly</Text>
            <Text style={styles.planPrice}>$9.99</Text>
            <Text style={styles.planUnit}>/ month</Text>
          </Pressable>
          <Pressable
            onPress={() => setPlan('yearly')}
            style={[styles.plan, plan === 'yearly' && styles.planActive]}
          >
            <View style={styles.saveTag}>
              <Text style={styles.saveText}>Save 50%</Text>
            </View>
            <Text style={styles.planLabel}>Yearly</Text>
            <Text style={styles.planPrice}>$59.99</Text>
            <Text style={styles.planUnit}>/ year</Text>
          </Pressable>
        </Animated.View>

        <View style={{ height: 24 }} />
        <PrimaryButton label="Start Free Trial" variant="gold" onPress={subscribe} />
        <Text style={styles.terms}>No commitment. Cancel anytime.</Text>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  heroWrap: { alignItems: 'center', marginTop: 16 },
  diamond: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#2A2110',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.premiumGold + '60',
  },
  sub: { color: colors.textMuted, marginTop: 6, fontSize: 14 },
  perks: { marginTop: 28, gap: 12 },
  perkRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  perkLabel: { color: colors.text, fontSize: 15 },
  planRow: { flexDirection: 'row', gap: 12, marginTop: 28 },
  plan: {
    flex: 1,
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    alignItems: 'center',
  },
  planActive: { borderColor: colors.premiumGold, backgroundColor: '#1A1408' },
  planLabel: { color: colors.textMuted, fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.4 },
  planPrice: { color: colors.text, fontSize: 22, fontWeight: '800', marginTop: 4 },
  planUnit: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  saveTag: {
    position: 'absolute',
    top: -10,
    right: -8,
    backgroundColor: colors.premiumGold,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  saveText: { color: '#0B0F0E', fontSize: 10, fontWeight: '700' },
  terms: { color: colors.textMuted, textAlign: 'center', marginTop: 12, fontSize: 12 },
});
