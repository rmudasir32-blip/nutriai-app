import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { colors, radius } from '../../theme';
import { RootStackParamList } from '../../navigation/types';

export const ScanScreen: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [permission, requestPermission] = useCameraPermissions();
  const [flash, setFlash] = useState<'off' | 'on'>('off');
  const cameraRef = useRef<CameraView>(null);
  const linePos = useSharedValue(0);

  useEffect(() => {
    linePos.value = withRepeat(
      withTiming(1, { duration: 1800, easing: Easing.inOut(Easing.cubic) }),
      -1,
      true,
    );
  }, [linePos]);

  const lineStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: linePos.value * 240 - 120 }],
  }));

  useEffect(() => {
    if (!permission?.granted) requestPermission();
  }, [permission, requestPermission]);

  const onCapture = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    let uri: string | undefined;
    try {
      const photo = await cameraRef.current?.takePictureAsync({ quality: 0.6 });
      uri = photo?.uri;
    } catch {
      // ignored — fall back to mock
    }
    nav.replace('Analyzing', { imageUri: uri });
  };

  return (
    <Screen noPadding>
      <View style={{ paddingHorizontal: 20 }}>
        <Header title="Scan Your Food" back onBack={() => nav.goBack()} />
      </View>

      <View style={styles.viewfinderWrap}>
        {permission?.granted ? (
          <CameraView
            ref={cameraRef}
            style={StyleSheet.absoluteFill}
            facing="back"
            enableTorch={flash === 'on'}
          />
        ) : (
          <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000' }]} />
        )}

        <View style={styles.frameOverlay} pointerEvents="none">
          <View style={styles.cornerTL} />
          <View style={styles.cornerTR} />
          <View style={styles.cornerBL} />
          <View style={styles.cornerBR} />
          <Animated.View style={[styles.scanLine, lineStyle]} />
        </View>
      </View>

      <View style={styles.controls}>
        <Pressable style={styles.sideBtn} hitSlop={10}>
          <Ionicons name="images" size={20} color={colors.text} />
        </Pressable>

        <Pressable onPress={onCapture} style={styles.shutterWrap} hitSlop={10}>
          <View style={styles.shutterRing}>
            <View style={styles.shutterInner} />
          </View>
        </Pressable>

        <Pressable
          style={styles.sideBtn}
          hitSlop={10}
          onPress={() => setFlash((f) => (f === 'on' ? 'off' : 'on'))}
        >
          <Ionicons
            name={flash === 'on' ? 'flash' : 'flash-outline'}
            size={20}
            color={flash === 'on' ? colors.green : colors.text}
          />
        </Pressable>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  viewfinderWrap: {
    flex: 1,
    margin: 16,
    borderRadius: radius.xl,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  frameOverlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' },
  cornerTL: { position: 'absolute', top: 30, left: 30, width: 36, height: 36, borderTopWidth: 3, borderLeftWidth: 3, borderColor: colors.green, borderTopLeftRadius: 12 },
  cornerTR: { position: 'absolute', top: 30, right: 30, width: 36, height: 36, borderTopWidth: 3, borderRightWidth: 3, borderColor: colors.green, borderTopRightRadius: 12 },
  cornerBL: { position: 'absolute', bottom: 30, left: 30, width: 36, height: 36, borderBottomWidth: 3, borderLeftWidth: 3, borderColor: colors.green, borderBottomLeftRadius: 12 },
  cornerBR: { position: 'absolute', bottom: 30, right: 30, width: 36, height: 36, borderBottomWidth: 3, borderRightWidth: 3, borderColor: colors.green, borderBottomRightRadius: 12 },
  scanLine: {
    position: 'absolute',
    left: 30,
    right: 30,
    height: 2,
    backgroundColor: colors.green,
    shadowColor: colors.green,
    shadowOpacity: 0.9,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 12,
  },
  sideBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  shutterWrap: { padding: 6 },
  shutterRing: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 3,
    borderColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: { width: 58, height: 58, borderRadius: 29, backgroundColor: colors.green },
});
