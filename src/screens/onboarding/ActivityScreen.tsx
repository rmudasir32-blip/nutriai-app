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
import { ActivityLevel } from '../../types';
import { useOnboardingDraft } from '../../store/onboarding';
import { OnboardingStackParamList } from '../../navigation/types';

const OPTIONS: { key: ActivityLevel; title: string; desc: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'sedentary', title: 'Sedentary', desc: 'Little or no exercise', icon: 'bed' },
  { key: 'light', title: 'Light', desc: '1-3 days per week', icon: 'walk' },
  { key: 'moderate', title: 'Moderate', desc: '3-5 days per week', icon: 'fitness' },
  { key: 'active', title: 'Active', desc: '6-7 days per week', icon: 'flash' },
];

export const ActivityScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { activity, setActivity } = useOnboardingDraft();

  return (
    <Screen>
      <Header back step={{ current: 3, total: 6 }} />
      <Animated.Text entering={FadeInDown.duration(450)} style={styles.title}>
        How active are you?
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(60).duration(450)} style={styles.sub}>
        Your activity level helps us customize your plan.
      </Animated.Text>

      <View style={styles.list}>
        {OPTIONS.map((o, i) => (
          <Animated.View key={o.key} entering={FadeInDown.delay(100 + i * 60).duration(500)}>
            <Card selected={activity === o.key} onPress={() => setActivity(o.key)}>
              <View style={styles.row}>
                <View style={[styles.iconBox, activity === o.key && { backgroundColor: colors.green }]}>
                  <Ionicons
                    name={o.icon}
                    size={20}
                    color={activity === o.key ? '#0B0F0E' : colors.green}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.optTitle}>{o.title}</Text>
                  <Text style={styles.optDesc}>{o.desc}</Text>
                </View>
                {activity === o.key && (
                  <Ionicons name="checkmark-circle" size={22} color={colors.green} />
                )}
              </View>
            </Card>
          </Animated.View>
        ))}
      </View>

      <View style={{ flex: 1 }} />
      <StepDots total={6} current={2} />
      <View style={{ height: 12 }} />
      <PrimaryButton label="Continue" disabled={!activity} onPress={() => nav.navigate('Diet')} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: { ...typography.h1, marginTop: 8, textAlign: 'center' },
  sub: { ...typography.small, marginTop: 6, textAlign: 'center', marginBottom: 20 },
  list: { gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optTitle: { color: colors.text, fontWeight: '700', fontSize: 16 },
  optDesc: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
});
