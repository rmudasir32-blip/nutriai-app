import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { useAppStore } from '../../store';
import { colors, radius, typography } from '../../theme';

export const AchievementsScreen: React.FC = () => {
  const profile = useAppStore((s) => s.profile);
  const items = useAppStore((s) => s.achievements);
  const streak = profile?.streak ?? 7;

  return (
    <Screen scroll>
      <Header back title="Achievements" />

      <Animated.View entering={FadeIn.duration(450)}>
        <LinearGradient
          colors={[colors.greenSoft, colors.bg]}
          style={styles.streakCard}
        >
          <View style={styles.flameWrap}>
            <Ionicons name="flame" size={48} color={colors.warn} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={typography.h1}>{streak}</Text>
            <Text style={styles.streakLabel}>Day Streak</Text>
            <Text style={styles.streakSub}>Keep it up!</Text>
          </View>
          <View>
            <Ionicons name="trophy" size={28} color={colors.premiumGold} />
          </View>
        </LinearGradient>
      </Animated.View>

      <Text style={[typography.h3, { marginTop: 22, marginBottom: 12 }]}>Badges</Text>
      <View style={styles.grid}>
        {items.map((a, i) => (
          <Animated.View
            key={a.id}
            entering={FadeInDown.delay(i * 40).duration(400)}
            style={styles.badge}
          >
            <View style={[styles.badgeIcon, !a.unlocked && { opacity: 0.3 }]}>
              <Text style={{ fontSize: 30 }}>{a.icon}</Text>
            </View>
            <Text style={[styles.badgeTitle, !a.unlocked && { color: colors.textDim }]}>
              {a.title}
            </Text>
            <Text style={styles.badgeDesc} numberOfLines={2}>
              {a.desc}
            </Text>
            {!a.unlocked && (
              <View style={styles.lock}>
                <Ionicons name="lock-closed" size={10} color={colors.textDim} />
              </View>
            )}
          </Animated.View>
        ))}
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  streakCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.green + '40',
    gap: 14,
    marginTop: 4,
  },
  flameWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#2A1A0E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakLabel: { color: colors.text, fontWeight: '700', fontSize: 14, marginTop: 4 },
  streakSub: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  badge: {
    width: '47%',
    flexGrow: 1,
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    alignItems: 'center',
    gap: 6,
  },
  badgeIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeTitle: { color: colors.text, fontWeight: '700', fontSize: 13, marginTop: 6 },
  badgeDesc: { color: colors.textMuted, fontSize: 11, textAlign: 'center' },
  lock: { position: 'absolute', top: 10, right: 10 },
});
