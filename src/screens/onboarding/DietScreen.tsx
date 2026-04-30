import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { PrimaryButton } from '../../components/PrimaryButton';
import { StepDots } from '../../components/StepDots';
import { Card } from '../../components/Card';
import { colors, radius, typography } from '../../theme';
import { DietPref } from '../../types';
import { useOnboardingDraft } from '../../store/onboarding';
import { OnboardingStackParamList } from '../../navigation/types';

const OPTIONS: { key: DietPref; label: string }[] = [
  { key: 'vegan', label: 'Vegan' },
  { key: 'vegetarian', label: 'Vegetarian' },
  { key: 'keto', label: 'Keto' },
  { key: 'high-protein', label: 'High Protein' },
  { key: 'no-dairy', label: 'No Dairy' },
  { key: 'no-nuts', label: 'No Nuts' },
];

export const DietScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { diet, toggleDiet, allergies, setAllergies } = useOnboardingDraft();

  return (
    <Screen scroll>
      <Header back step={{ current: 4, total: 6 }} />
      <Animated.Text entering={FadeInDown.duration(450)} style={styles.title}>
        Diet preferences
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(60).duration(450)} style={styles.sub}>
        Select all that apply to you.
      </Animated.Text>

      <View style={styles.grid}>
        {OPTIONS.map((o, i) => {
          const selected = diet.includes(o.key);
          return (
            <Animated.View
              key={o.key}
              entering={FadeInDown.delay(100 + i * 50).duration(450)}
              style={{ width: '48%' }}
            >
              <Card selected={selected} onPress={() => toggleDiet(o.key)}>
                <Text style={[styles.optLabel, selected && { color: colors.green }]}>{o.label}</Text>
              </Card>
            </Animated.View>
          );
        })}
      </View>

      <Animated.View entering={FadeInDown.delay(420).duration(450)}>
        <Text style={[styles.title, { fontSize: 16, marginTop: 24 }]}>Any Allergies?</Text>
        <Text style={[styles.sub, { marginBottom: 12 }]}>Let us know (Optional)</Text>
        <View style={styles.input}>
          <TextInput
            value={allergies}
            onChangeText={setAllergies}
            placeholder="e.g. peanuts, shellfish"
            placeholderTextColor={colors.textPlaceholder}
            style={{ color: colors.text, padding: 0, fontSize: 14 }}
          />
        </View>
      </Animated.View>

      <View style={{ height: 24 }} />
      <StepDots total={6} current={3} />
      <View style={{ height: 12 }} />
      <PrimaryButton label="Continue" onPress={() => nav.navigate('Plan')} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: { ...typography.h1, marginTop: 8, textAlign: 'center' },
  sub: { ...typography.small, marginTop: 6, textAlign: 'center', marginBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  optLabel: { color: colors.text, fontWeight: '700', fontSize: 14, textAlign: 'center' },
  input: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
});
