import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize } from '../theme';
import { usePathname, useRouter } from 'expo-router';

const tabs = [
  { name: 'index', label: '首页', icon: 'home' as const, path: '/' },
  { name: 'nutrition', label: '饮食', icon: 'restaurant' as const, path: '/nutrition' },
  { name: 'progress', label: '进化', icon: 'trending-up' as const, path: '/progress' },
  { name: 'profile', label: '我的', icon: 'person' as const, path: '/profile' },
];

export function TabBar() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const router = useRouter();

  const getCurrentTab = () => {
    if (pathname === '/' || pathname === '/index') return 'index';
    const path = pathname.replace('/', '');
    return tabs.some(tab => tab.name === path) ? path : 'index';
  };

  const currentTab = getCurrentTab();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + Spacing.sm }]}>
      {tabs.map((tab) => {
        const isActive = currentTab === tab.name;
        return (
          <TouchableOpacity
            key={tab.name}
            style={styles.tab}
            onPress={() => router.push(tab.path as any)}
          >
            <Ionicons
              name={tab.icon}
              size={24}
              color={isActive ? Colors.dark.primary : Colors.dark.textMuted}
            />
            <Text
              style={[
                styles.label,
                { color: isActive ? Colors.dark.primary : Colors.dark.textMuted },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'rgba(15, 15, 15, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: Spacing.sm,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  label: {
    fontSize: FontSize.xs,
  },
});
