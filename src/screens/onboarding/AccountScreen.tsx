import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { StepDots } from '../../components/StepDots';
import { colors, radius, typography } from '../../theme';
import { useOnboardingDraft } from '../../store/onboarding';
import { useAppStore } from '../../store';
import { macroSplit, targetCalories } from '../../utils/nutrition';

interface MethodProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}

const Method: React.FC<MethodProps> = ({ icon, label, onPress }) => (
  <Pressable onPress={onPress} style={styles.method}>
    <Ionicons name={icon} size={20} color={colors.text} />
    <Text style={styles.methodLabel}>{label}</Text>
  </Pressable>
);

export const AccountScreen: React.FC = () => {
  const draft = useOnboardingDraft();
  const setOnboarded = useAppStore((s) => s.setOnboarded);
  const setProfile = useAppStore((s) => s.setProfile);

  const finish = (provider: string) => {
    const goal = draft.goal ?? 'maintain';
    const kcal = targetCalories(
      draft.weightKg ?? 70,
      draft.heightCm ?? 175,
      draft.age ?? 25,
      draft.activity ?? 'moderate',
      goal,
    );
    const m = macroSplit(kcal, goal);
    setProfile({
      name: draft.name?.trim() || 'Alex Morgan',
      email: draft.email?.trim() || `alex.${provider}@email.com`,
      goal,
      age: draft.age ?? 25,
      heightCm: draft.heightCm ?? 175,
      weightKg: draft.weightKg ?? 70,
      activity: draft.activity ?? 'moderate',
      diet: draft.diet,
      allergies: draft.allergies,
      dailyCalories: kcal,
      proteinG: m.proteinG,
      carbsG: m.carbsG,
      fatG: m.fatG,
      isPremium: false,
      streak: 7,
    });
    setOnboarded(true);
    draft.reset();
  };

  return (
    <Screen>
      <Header back step={{ current: 6, total: 6 }} />
      <Animated.Text entering={FadeInDown.duration(450)} style={styles.title}>
        Create your account
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(60).duration(450)} style={styles.sub}>
        Save your progress and sync across devices.
      </Animated.Text>

      <View style={styles.list}>
        <Animated.View entering={FadeInDown.delay(120).duration(450)}>
          <Method icon="logo-google" label="Continue with Google" onPress={() => finish('google')} />
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(180).duration(450)}>
          <Method icon="logo-apple" label="Continue with Apple" onPress={() => finish('apple')} />
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(240).duration(450)}>
          <Method icon="mail" label="Continue with Email" onPress={() => finish('email')} />
        </Animated.View>
      </View>

      <View style={{ flex: 1 }} />
      <Text style={styles.signin}>
        Already have an account? <Text style={{ color: colors.green, fontWeight: '700' }}>Log in</Text>
      </Text>
      <View style={{ height: 12 }} />
      <StepDots total={6} current={5} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: { ...typography.h1, marginTop: 8, textAlign: 'center' },
  sub: { ...typography.small, marginTop: 6, textAlign: 'center', marginBottom: 20 },
  list: { gap: 12 },
  method: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  methodLabel: { color: colors.text, fontWeight: '600', fontSize: 15 },
  signin: { textAlign: 'center', color: colors.textMuted, fontSize: 13 },
});
