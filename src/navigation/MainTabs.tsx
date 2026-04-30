import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, shadows } from '../theme';
import { TabParamList, RootStackParamList } from './types';

import { HomeScreen } from '../screens/main/HomeScreen';
import { PlanScreen } from '../screens/plan/PlanScreen';
import { InsightsScreen } from '../screens/progress/InsightsScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator<TabParamList>();

const Empty = () => <View style={{ flex: 1, backgroundColor: colors.bg }} />;

const ScanFab: React.FC = () => {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <Pressable
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
        nav.navigate('Scan');
      }}
      style={styles.fabWrap}
    >
      <LinearGradient
        colors={[colors.green, colors.greenStrong]}
        style={[styles.fab, shadows.glow]}
      >
        <Ionicons name="scan" size={26} color="#0B0F0E" />
      </LinearGradient>
    </Pressable>
  );
};

export const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: colors.textDim,
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600', marginTop: 2 },
        tabBarIcon: ({ color, focused }) => {
          const icons: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
            Home: focused ? 'home' : 'home-outline',
            ScanTab: 'scan',
            Plan: focused ? 'restaurant' : 'restaurant-outline',
            Insights: focused ? 'stats-chart' : 'stats-chart-outline',
            Profile: focused ? 'person' : 'person-outline',
          };
          if (route.name === 'ScanTab') return <View style={{ height: 26 }} />;
          return <Ionicons name={icons[route.name as keyof TabParamList]} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="Plan"
        component={PlanScreen}
        options={{ tabBarLabel: 'Plan' }}
      />
      <Tab.Screen
        name="ScanTab"
        component={Empty}
        options={{
          tabBarLabel: '',
          tabBarButton: () => <ScanFab />,
        }}
      />
      <Tab.Screen
        name="Insights"
        component={InsightsScreen}
        options={{ tabBarLabel: 'Insights' }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.bgElev,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
    height: 70,
    paddingBottom: 14,
    paddingTop: 8,
  },
  fabWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 18,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
