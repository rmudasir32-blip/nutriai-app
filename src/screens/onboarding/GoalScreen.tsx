import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { StepDots } from '../../components/StepDots';
import { colors, radius, typography } from '../../theme';
import { Goal } from '../../types';
import { useOnboardingDraft } from '../../store/onboarding';
import { OnboardingStackParamList } from '../../navigation/types';

const OPTIONS: { key: Goal; title: string; desc: string; icon: keyof typeof Ionicons.glyphMap; emoji: string }[] = [
  { key: 'lose', title: 'Lose Weight', desc: 'Burn fat & become healthier', icon: 'flame', emoji: '🥗' },
  { key: 'gain', title: 'Gain Muscle', desc: 'Build strength & size', icon: 'barbell', emoji: '💪' },
  { key: 'maintain', title: 'Maintain Weight', desc: 'Stay fit & healthy', icon: 'leaf', emoji: '🌿' },
];

export const GoalScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { goal, setGoal } = useOnboardingDraft();

  return (
    <Screen>
      <Header back step={{ current: 1, total: 6 }} />
      <Animated.Text entering={FadeInDown.duration(500)} style={styles.title}>
        What's your goal?
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(70).duration(500)} style={styles.sub}>
        We'll personalize your plan based on your goal.
      </Animated.Text>

      <View style={styles.list}>
        {OPTIONS.map((o, i) => (
          <Animated.View key={o.key} entering={FadeInDown.delay(120 + i * 60).duration(500)}>
            <Card selected={goal === o.key} onPress={() => setGoal(o.key)}>
              <View style={styles.row}>
                <View style={styles.emojiBox}>
                  <Text style={{ fontSize: 26 }}>{o.emoji}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.optTitle}>{o.title}</Text>
                  <Text style={styles.optDesc}>{o.desc}</Text>
                </View>
                {goal === o.key && (
                  <Ionicons name="checkmark-circle" size={24} color={colors.green} />
                )}
              </View>
            </Card>
          </Animated.View>
        ))}
      </View>

      <View style={{ flex: 1 }} />
      <StepDots total={6} current={0} />
      <View style={{ height: 12 }} />
      <PrimaryButton
        label="Continue"
        disabled={!goal}
        onPress={() => nav.navigate('Body')}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: { ...typography.h1, marginTop: 8, textAlign: 'center' },
  sub: { ...typography.small, marginTop: 6, textAlign: 'center', marginBottom: 20 },
  list: { gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  emojiBox: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optTitle: { color: colors.text, fontWeight: '700', fontSize: 16 },
  optDesc: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
});
