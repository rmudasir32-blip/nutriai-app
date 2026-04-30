import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { StepDots } from '../../components/StepDots';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors, radius, typography } from '../../theme';
import { useOnboardingDraft } from '../../store/onboarding';
import { useAppStore } from '../../store';
import { macroSplit, targetCalories } from '../../utils/nutrition';
import { isSupabaseConfigured } from '../../services/supabase';
import {
  signInWithApple,
  signInWithGoogle,
  signInWithEmail,
  signUpWithEmail,
} from '../../services/auth';
import { upsertProfile } from '../../services/sync';
import { supabase } from '../../services/supabase';
import { setSuppressAutoHydrate } from '../../hooks/useSupabaseSync';
import { UserProfile } from '../../types';

interface MethodProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  disabled?: boolean;
}

const Method: React.FC<MethodProps> = ({ icon, label, onPress, disabled }) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    style={[styles.method, disabled && { opacity: 0.5 }]}
  >
    <Ionicons name={icon} size={20} color={colors.text} />
    <Text style={styles.methodLabel}>{label}</Text>
  </Pressable>
);

export const AccountScreen: React.FC = () => {
  const draft = useOnboardingDraft();
  const setOnboarded = useAppStore((s) => s.setOnboarded);
  const setProfile = useAppStore((s) => s.setProfile);

  const [loading, setLoading] = useState<null | 'google' | 'apple' | 'email'>(null);
  const [emailOpen, setEmailOpen] = useState(false);
  const [mode, setMode] = useState<'signup' | 'signin'>('signup');
  const [email, setEmail] = useState(draft.email ?? '');
  const [password, setPassword] = useState('');
  const [name, setName] = useState(draft.name ?? '');

  const buildProfile = (): UserProfile => {
    const goal = draft.goal ?? 'maintain';
    const kcal = targetCalories(
      draft.weightKg ?? 70,
      draft.heightCm ?? 175,
      draft.age ?? 25,
      draft.activity ?? 'moderate',
      goal,
    );
    const m = macroSplit(kcal, goal);
    return {
      name: draft.name?.trim() || name.trim() || 'Alex Morgan',
      email: draft.email?.trim() || email.trim() || undefined,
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
      streak: 0,
    };
  };

  const finishLocal = (provider: string, providedEmail?: string) => {
    const p = buildProfile();
    if (providedEmail) p.email = providedEmail;
    setProfile(p);
    setOnboarded(true);
    draft.reset();
  };

  const finishAuthenticated = async () => {
    const p = buildProfile();
    try {
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (user) {
        p.email = user.email ?? p.email;
        p.name = (user.user_metadata as any)?.name ?? p.name;
        await upsertProfile(user.id, p);
      }
    } catch (err) {
      console.warn('[account] upsertProfile failed', err);
    }
    setProfile(p);
    setOnboarded(true);
    draft.reset();
  };

  const withLoading = async (
    key: 'google' | 'apple' | 'email',
    fn: () => Promise<void>,
  ) => {
    try {
      setLoading(key);
      // Prevent useSupabaseSync from racing with finishAuthenticated and
      // overwriting the fresh onboarding profile with trigger defaults.
      setSuppressAutoHydrate(true);
      await fn();
    } catch (err: any) {
      Alert.alert('Sign-in failed', err?.message ?? 'Please try again');
    } finally {
      setSuppressAutoHydrate(false);
      setLoading(null);
    }
  };

  const onGoogle = () =>
    withLoading('google', async () => {
      if (!isSupabaseConfigured) return finishLocal('google');
      await signInWithGoogle();
      await finishAuthenticated();
    });

  const onApple = () =>
    withLoading('apple', async () => {
      if (!isSupabaseConfigured) return finishLocal('apple');
      await signInWithApple();
      await finishAuthenticated();
    });

  const onEmailSubmit = () =>
    withLoading('email', async () => {
      if (!isSupabaseConfigured) {
        finishLocal('email', email || undefined);
        setEmailOpen(false);
        return;
      }
      if (mode === 'signup') {
        await signUpWithEmail(email.trim(), password, name.trim() || 'User');
      } else {
        await signInWithEmail(email.trim(), password);
      }
      await finishAuthenticated();
      setEmailOpen(false);
    });

  return (
    <Screen>
      <Header back step={{ current: 6, total: 6 }} />
      <Animated.Text entering={FadeInDown.duration(450)} style={styles.title}>
        Create your account
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(60).duration(450)} style={styles.sub}>
        Save your progress and sync across devices.
      </Animated.Text>

      {!isSupabaseConfigured && (
        <View style={styles.banner}>
          <Ionicons name="information-circle" size={14} color={colors.carbs} />
          <Text style={styles.bannerText}>
            Supabase not configured — sign-in will run in local-only mode.
          </Text>
        </View>
      )}

      <View style={styles.list}>
        <Animated.View entering={FadeInDown.delay(120).duration(450)}>
          <Method
            icon={loading === 'google' ? 'sync' : 'logo-google'}
            label={loading === 'google' ? 'Connecting…' : 'Continue with Google'}
            onPress={onGoogle}
            disabled={loading !== null}
          />
        </Animated.View>
        {Platform.OS === 'ios' && (
          <Animated.View entering={FadeInDown.delay(180).duration(450)}>
            <Method
              icon={loading === 'apple' ? 'sync' : 'logo-apple'}
              label={loading === 'apple' ? 'Connecting…' : 'Continue with Apple'}
              onPress={onApple}
              disabled={loading !== null}
            />
          </Animated.View>
        )}
        <Animated.View entering={FadeInDown.delay(240).duration(450)}>
          <Method
            icon="mail"
            label="Continue with Email"
            onPress={() => setEmailOpen(true)}
            disabled={loading !== null}
          />
        </Animated.View>
      </View>

      <View style={{ flex: 1 }} />
      <Text style={styles.signin}>
        Already have an account?{' '}
        <Text
          style={{ color: colors.green, fontWeight: '700' }}
          onPress={() => {
            setMode('signin');
            setEmailOpen(true);
          }}
        >
          Log in
        </Text>
      </Text>
      <View style={{ height: 12 }} />
      <StepDots total={6} current={5} />

      <Modal
        visible={emailOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setEmailOpen(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalWrap}
        >
          <Pressable style={styles.modalBackdrop} onPress={() => setEmailOpen(false)} />
          <View style={styles.modalCard}>
            <View style={styles.tabRow}>
              <Pressable
                style={[styles.tab, mode === 'signup' && styles.tabActive]}
                onPress={() => setMode('signup')}
              >
                <Text style={[styles.tabText, mode === 'signup' && styles.tabTextActive]}>
                  Sign Up
                </Text>
              </Pressable>
              <Pressable
                style={[styles.tab, mode === 'signin' && styles.tabActive]}
                onPress={() => setMode('signin')}
              >
                <Text style={[styles.tabText, mode === 'signin' && styles.tabTextActive]}>
                  Log In
                </Text>
              </Pressable>
            </View>
            {mode === 'signup' && (
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>Name</Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Alex Morgan"
                  placeholderTextColor={colors.textMuted}
                  style={styles.input}
                />
              </View>
            )}
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                placeholderTextColor={colors.textMuted}
                autoCapitalize="none"
                keyboardType="email-address"
                style={styles.input}
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor={colors.textMuted}
                secureTextEntry
                style={styles.input}
              />
            </View>
            <PrimaryButton
              label={
                loading === 'email'
                  ? 'Please wait…'
                  : mode === 'signup'
                    ? 'Create account'
                    : 'Log in'
              }
              onPress={onEmailSubmit}
              loading={loading === 'email'}
              disabled={loading !== null || !email || !password}
            />
            {loading === 'email' && (
              <ActivityIndicator color={colors.green} style={{ marginTop: 8 }} />
            )}
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: { ...typography.h1, marginTop: 8, textAlign: 'center' },
  sub: { ...typography.small, marginTop: 6, textAlign: 'center', marginBottom: 20 },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#2A200A',
    borderColor: colors.carbs,
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: radius.md,
    marginBottom: 16,
  },
  bannerText: { color: colors.carbs, fontSize: 12, flex: 1 },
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
  modalWrap: { flex: 1, justifyContent: 'flex-end' },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  modalCard: {
    backgroundColor: colors.card,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    gap: 14,
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: colors.bg,
    borderRadius: radius.md,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  tabActive: { backgroundColor: colors.green },
  tabText: { color: colors.textMuted, fontWeight: '600' },
  tabTextActive: { color: '#0B0F0E' },
  field: { gap: 6 },
  fieldLabel: { color: colors.textMuted, fontSize: 12 },
  input: {
    backgroundColor: colors.bg,
    color: colors.text,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
});
