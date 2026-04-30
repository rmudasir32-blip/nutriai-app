import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors } from '../../theme';
import { RootStackParamList } from '../../navigation/types';

export const ScanFailedScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <Screen>
      <Header back title="Scan Failed" />
      <View style={styles.center}>
        <View style={styles.iconBox}>
          <Ionicons name="camera-reverse" size={40} color={colors.danger} />
        </View>
        <Text style={styles.title}>We couldn't detect food</Text>
        <Text style={styles.desc}>Try again with a clearer image.</Text>
      </View>
      <PrimaryButton label="Try Again" onPress={() => nav.replace('Scan')} />
      <View style={{ height: 12 }} />
      <PrimaryButton
        label="Add Manually"
        variant="outline"
        onPress={() => nav.replace('SearchFoods')}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 },
  iconBox: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#2A0F0F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.text, fontSize: 18, fontWeight: '700' },
  desc: { color: colors.textMuted, fontSize: 13 },
});
