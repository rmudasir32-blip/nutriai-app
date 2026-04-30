import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { PrimaryButton } from '../../components/PrimaryButton';
import { StepDots } from '../../components/StepDots';
import { colors, radius, typography } from '../../theme';
import { useOnboardingDraft } from '../../store/onboarding';
import { OnboardingStackParamList } from '../../navigation/types';

interface FieldProps {
  label: string;
  unit: string;
  value: string;
  onChange: (v: string) => void;
}

const Field: React.FC<FieldProps> = ({ label, unit, value, onChange }) => (
  <View style={styles.field}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputRow}>
      <TextInput
        keyboardType="number-pad"
        value={value}
        onChangeText={onChange}
        style={styles.input}
        placeholderTextColor={colors.textPlaceholder}
        maxLength={3}
      />
      <Text style={styles.unit}>{unit}</Text>
    </View>
  </View>
);

export const BodyScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const draft = useOnboardingDraft();
  const valid =
    !!draft.age && draft.age > 9 && !!draft.heightCm && draft.heightCm > 80 && !!draft.weightKg && draft.weightKg > 20;

  return (
    <Screen>
      <Header back step={{ current: 2, total: 6 }} />
      <Animated.Text entering={FadeInDown.duration(450)} style={styles.title}>
        Tell us about you
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(60).duration(450)} style={styles.sub}>
        This helps us calculate your calorie needs.
      </Animated.Text>

      <View style={styles.list}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <Field
            label="Age"
            unit="Years"
            value={String(draft.age ?? '')}
            onChange={(v) => draft.setBody({ age: Number(v) || undefined })}
          />
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(160).duration(500)}>
          <Field
            label="Height"
            unit="cm"
            value={String(draft.heightCm ?? '')}
            onChange={(v) => draft.setBody({ heightCm: Number(v) || undefined })}
          />
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(220).duration(500)}>
          <Field
            label="Weight"
            unit="kg"
            value={String(draft.weightKg ?? '')}
            onChange={(v) => draft.setBody({ weightKg: Number(v) || undefined })}
          />
        </Animated.View>
      </View>

      <View style={{ flex: 1 }} />
      <StepDots total={6} current={1} />
      <View style={{ height: 12 }} />
      <PrimaryButton label="Continue" disabled={!valid} onPress={() => nav.navigate('Activity')} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: { ...typography.h1, marginTop: 8, textAlign: 'center' },
  sub: { ...typography.small, marginTop: 6, textAlign: 'center', marginBottom: 20 },
  list: { gap: 14 },
  field: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  label: { color: colors.textMuted, fontSize: 12, letterSpacing: 0.4, textTransform: 'uppercase' },
  inputRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  input: { color: colors.text, fontSize: 22, fontWeight: '700', paddingVertical: 6, flex: 1 },
  unit: { color: colors.textMuted, fontSize: 14 },
});
