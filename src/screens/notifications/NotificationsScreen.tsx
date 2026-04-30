import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { useAppStore } from '../../store';
import { colors, radius, typography } from '../../theme';
import { Notification } from '../../types';

export const NotificationsScreen: React.FC = () => {
  const list = useAppStore((s) => s.notifications);
  const markAll = useAppStore((s) => s.markAllNotificationsRead);
  const toggle = useAppStore((s) => s.toggleNotificationRead);

  const today = list.filter((n) => n.group === 'today');
  const yesterday = list.filter((n) => n.group === 'yesterday');

  return (
    <Screen scroll>
      <Header
        back
        title="Notifications"
        right={
          <Pressable onPress={markAll}>
            <Text style={{ color: colors.green, fontWeight: '600', fontSize: 13 }}>Mark all</Text>
          </Pressable>
        }
      />

      {today.length > 0 && (
        <View style={{ marginTop: 4 }}>
          <Text style={styles.section}>Today</Text>
          <View style={{ gap: 8 }}>
            {today.map((n) => (
              <Row key={n.id} n={n} onPress={() => toggle(n.id)} />
            ))}
          </View>
        </View>
      )}

      {yesterday.length > 0 && (
        <View style={{ marginTop: 18 }}>
          <Text style={styles.section}>Yesterday</Text>
          <View style={{ gap: 8 }}>
            {yesterday.map((n) => (
              <Row key={n.id} n={n} onPress={() => toggle(n.id)} />
            ))}
          </View>
        </View>
      )}

      <View style={{ height: 16 }} />
      <Pressable onPress={markAll} style={styles.markAll}>
        <Text style={{ color: colors.green, fontWeight: '700' }}>Mark all as read</Text>
      </Pressable>
    </Screen>
  );
};

const Row: React.FC<{ n: Notification; onPress: () => void }> = ({ n, onPress }) => (
  <Animated.View entering={FadeIn}>
    <Pressable style={styles.row} onPress={onPress}>
      <View style={styles.icon}>
        <Text style={{ fontSize: 22 }}>{n.icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, !n.read && { fontWeight: '700' }]}>{n.title}</Text>
        {n.desc ? <Text style={styles.desc}>{n.desc}</Text> : null}
      </View>
      <Text style={styles.time}>{n.time}</Text>
      {!n.read && <View style={styles.dot} />}
    </Pressable>
  </Animated.View>
);

const styles = StyleSheet.create({
  section: {
    color: colors.textMuted,
    fontSize: 12,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 12,
    borderRadius: radius.lg,
    gap: 12,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.text, fontSize: 14 },
  desc: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  time: { color: colors.textMuted, fontSize: 12 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.green, marginLeft: 8 },
  markAll: {
    alignSelf: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.green,
  },
});
