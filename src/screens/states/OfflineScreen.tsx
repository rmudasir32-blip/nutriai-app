import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors } from '../../theme';

export const OfflineScreen: React.FC = () => {
  const nav = useNavigation();
  return (
    <Screen>
      <Header back title="You're Offline" />
      <View style={styles.center}>
        <View style={styles.iconBox}>
          <Ionicons name="cloud-offline" size={40} color={colors.water} />
        </View>
        <Text style={styles.title}>Some features are unavailable</Text>
        <Text style={styles.desc}>Connect to the internet and try again.</Text>
      </View>
      <PrimaryButton label="Retry" onPress={() => nav.goBack()} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 },
  iconBox: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#101A28',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.text, fontSize: 18, fontWeight: '700' },
  desc: { color: colors.textMuted, fontSize: 13 },
});
