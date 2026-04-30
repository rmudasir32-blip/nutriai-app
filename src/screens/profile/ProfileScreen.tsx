import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { useAppStore } from '../../store';
import { signOut } from '../../services/auth';
import { colors, radius, typography } from '../../theme';
import { RootStackParamList } from '../../navigation/types';

const ROWS: { key: string; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'personal', label: 'Personal Information', icon: 'person-outline' },
  { key: 'goals', label: 'My Goals', icon: 'flag-outline' },
  { key: 'health', label: 'Health Data', icon: 'pulse-outline' },
  { key: 'integrations', label: 'Integrations', icon: 'sync-outline' },
  { key: 'settings', label: 'Settings', icon: 'settings-outline' },
  { key: 'help', label: 'Help & Support', icon: 'help-circle-outline' },
];

export const ProfileScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const profile = useAppStore((s) => s.profile);
  const reset = useAppStore((s) => s.resetApp);

  if (!profile) return null;

  return (
    <Screen scroll>
      <Header title="Profile" />

      <Animated.View entering={FadeIn.duration(400)} style={styles.profileCard}>
        <View style={styles.avatarRow}>
          <LinearGradient
            colors={[colors.green, colors.greenStrong]}
            style={styles.avatar}
          >
            <Text style={{ fontSize: 28, fontWeight: '800', color: '#0B0F0E' }}>
              {profile.name[0]?.toUpperCase()}
            </Text>
          </LinearGradient>
          <View style={{ alignItems: 'center', marginTop: 12 }}>
            <Text style={typography.h2}>{profile.name}</Text>
            <Text style={styles.email}>{profile.email}</Text>
            {profile.isPremium && (
              <View style={styles.premiumPill}>
                <Ionicons name="diamond" size={12} color={colors.premiumGold} />
                <Text style={styles.premiumText}>Premium Member</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.statsRow}>
          <Stat label="Goal" value={`${profile.goal === 'lose' ? '-' : profile.goal === 'gain' ? '+' : ''}${profile.goal === 'lose' ? '12' : profile.goal === 'gain' ? '8' : '0'}kg`} />
          <Stat label="Current" value={`${profile.weightKg}kg`} />
          <Stat label="Streak" value={`${profile.streak} days`} />
        </View>
      </Animated.View>

      <View style={{ marginTop: 18, gap: 8 }}>
        {ROWS.map((r, i) => (
          <Animated.View key={r.key} entering={FadeInDown.delay(i * 40).duration(400)}>
            <Pressable style={styles.row}>
              <View style={styles.rowIcon}>
                <Ionicons name={r.icon} size={20} color={colors.green} />
              </View>
              <Text style={styles.rowLabel}>{r.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textDim} />
            </Pressable>
          </Animated.View>
        ))}
      </View>

      {!profile.isPremium && (
        <Pressable
          style={styles.premiumCard}
          onPress={() => nav.navigate('Premium')}
        >
          <Ionicons name="diamond" size={20} color={colors.premiumGold} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ color: colors.text, fontWeight: '700' }}>Upgrade to Premium</Text>
            <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>
              Unlock advanced features
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textDim} />
        </Pressable>
      )}

      <Pressable
        style={styles.signOut}
        onPress={() =>
          Alert.alert('Sign out', 'This will clear your profile and meal data on this device.', [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Sign out',
              style: 'destructive',
              onPress: async () => {
                try {
                  await signOut();
                } catch {}
                reset();
              },
            },
          ])
        }
      >
        <Text style={{ color: colors.danger, fontWeight: '600' }}>Sign Out / Reset</Text>
      </Pressable>
    </Screen>
  );
};

const Stat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.statBox}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: colors.card,
    padding: 20,
    borderRadius: radius.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  avatarRow: { alignItems: 'center' },
  avatar: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center' },
  email: { color: colors.textMuted, fontSize: 13, marginTop: 4 },
  premiumPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#2A2110',
    marginTop: 10,
  },
  premiumText: { color: colors.premiumGold, fontSize: 11, fontWeight: '700' },
  statsRow: { flexDirection: 'row', marginTop: 18, gap: 8, alignSelf: 'stretch' },
  statBox: {
    flex: 1,
    backgroundColor: colors.bgElev,
    paddingVertical: 12,
    borderRadius: radius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  statValue: { color: colors.text, fontWeight: '700', fontSize: 16 },
  statLabel: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: { color: colors.text, flex: 1, fontWeight: '500' },
  premiumCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.lg,
    marginTop: 18,
    borderWidth: 1,
    borderColor: colors.premiumGold + '40',
  },
  signOut: { alignSelf: 'center', marginTop: 16, padding: 12 },
});
