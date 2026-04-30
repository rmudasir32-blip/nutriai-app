import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { CalorieRing } from '../../components/CalorieRing';
import { PrimaryButton } from '../../components/PrimaryButton';
import { StepDots } from '../../components/StepDots';
import { MacroPill } from '../../components/MacroPill';
import { colors, typography } from '../../theme';
import { useOnboardingDraft } from '../../store/onboarding';
import { OnboardingStackParamList } from '../../navigation/types';
import { macroSplit, targetCalories } from '../../utils/nutrition';

export const PlanScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const draft = useOnboardingDraft();

  const { kcal, p, c, f } = useMemo(() => {
    const goal = draft.goal ?? 'maintain';
    const k = targetCalories(
      draft.weightKg ?? 70,
      draft.heightCm ?? 175,
      draft.age ?? 25,
      draft.activity ?? 'moderate',
      goal,
    );
    const m = macroSplit(k, goal);
    return { kcal: k, p: m.proteinG, c: m.carbsG, f: m.fatG };
  }, [draft]);

  const losePerWeek = draft.goal === 'lose' ? 0.5 : draft.goal === 'gain' ? 0.4 : 0;

  return (
    <Screen>
      <Header back step={{ current: 5, total: 6 }} />
      <Animated.Text entering={FadeInDown.duration(450)} style={styles.title}>
        Your personalized plan
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(60).duration(450)} style={styles.sub}>
        Here's your daily nutrition target.
      </Animated.Text>

      <Animated.View entering={FadeIn.delay(150).duration(700)} style={styles.ringWrap}>
        <CalorieRing consumed={kcal} goal={kcal} size={210} stroke={16} hideText />
        <View style={styles.center} pointerEvents="none">
          <Text style={styles.kcal}>{kcal.toLocaleString()}</Text>
          <Text style={styles.unit}>kcal / day</Text>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(280).duration(450)} style={styles.macroRow}>
        <MacroPill label="Protein" value={`${p}g`} color={colors.protein} />
        <MacroPill label="Carbs" value={`${c}g`} color={colors.carbs} />
        <MacroPill label="Fat" value={`${f}g`} color={colors.fat} />
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(360).duration(450)} style={styles.predict}>
        {draft.goal !== 'maintain' ? (
          <Text style={styles.predictText}>
            You'll {draft.goal === 'lose' ? 'lose' : 'gain'} ~{losePerWeek}kg per week
          </Text>
        ) : (
          <Text style={styles.predictText}>You'll maintain your current weight</Text>
        )}
        <Text style={styles.predictSub}>Stay consistent and hit your goal!</Text>
      </Animated.View>

      <View style={{ flex: 1 }} />
      <StepDots total={6} current={4} />
      <View style={{ height: 12 }} />
      <PrimaryButton label="Continue" onPress={() => nav.navigate('Account')} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: { ...typography.h1, marginTop: 8, textAlign: 'center' },
  sub: { ...typography.small, marginTop: 6, textAlign: 'center', marginBottom: 20 },
  ringWrap: { alignSelf: 'center', alignItems: 'center', justifyContent: 'center' },
  center: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  kcal: { color: colors.text, fontSize: 38, fontWeight: '800', letterSpacing: -0.6 },
  unit: { color: colors.textMuted, marginTop: 4, fontSize: 13 },
  macroRow: { flexDirection: 'row', gap: 10, marginTop: 28 },
  predict: {
    backgroundColor: colors.greenSoft,
    borderRadius: 14,
    padding: 14,
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.green + '50',
  },
  predictText: { color: colors.green, fontWeight: '700', fontSize: 14 },
  predictSub: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
});
