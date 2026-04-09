import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { profileService } from '../src/services';
import { Colors, Spacing, FontSize, BorderRadius } from '../src/theme';
import { GlassCard, TabBar } from '../src/components';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, signOut } = useAuth();
  
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalDuration: 0,
    totalCalories: 0,
    achievementsUnlocked: 0,
  });

  const loadUserProfile = useCallback(async () => {
    if (!user?.id) return;
    try {
      const [userProfile, userStats] = await Promise.all([
        profileService.getProfile(user.id),
        profileService.getUserStats(user.id),
      ]);
      setProfile(userProfile);
      setStats(userStats);
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  }, [user?.id]);

  useEffect(() => {
    if (user) {
      loadUserProfile();
    } else {
      setProfile(null);
    }
  }, [user, loadUserProfile]);

  if (!user) {
    return null;
  }

  const handleSignOut = () => {
    const runSignOut = async () => {
      await signOut();
      router.replace('/auth/sign-in');
    };

    // RN Web 上 Alert.alert 往往不渲染任何 UI，表现为「点了没反应」
    if (Platform.OS === 'web') {
      if (typeof globalThis.confirm === 'function' && globalThis.confirm('确定要退出登录吗？')) {
        void runSignOut();
      }
      return;
    }

    Alert.alert('退出登录', '确定要退出登录吗？', [
      { text: '取消', style: 'cancel' },
      { text: '确定', style: 'destructive', onPress: () => void runSignOut() },
    ]);
  };

  if (!profile) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.dark.primary} />
          <Text style={styles.loadingText}>加载中...</Text>
          {user?.email ? <Text style={styles.loadingHint}>{user.email}</Text> : null}
        </View>
        <TabBar />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={{ paddingTop: insets.top + Spacing.md, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>个人中心</Text>
          <Text style={styles.subtitle}>设置和个人信息</Text>
        </View>

        <GlassCard style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={48} color={Colors.dark.text} />
          </View>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <Text style={styles.level}>{profile.rank} Lv.{profile.level}</Text>
        </GlassCard>

        <GlassCard style={styles.section}>
          <Text style={styles.sectionTitle}>训练数据</Text>
          <View style={styles.statsGrid}>
            {[
              { label: '总训练次数', value: stats.totalWorkouts.toString() },
              { label: '总训练时长', value: (stats.totalDuration / 60).toFixed(1) + ' 小时' },
              { label: '消耗热量', value: stats.totalCalories.toLocaleString() + ' 千卡' },
              { label: '成就解锁', value: stats.achievementsUnlocked + ' 个' },
            ].map((stat, index) => (
              <View key={index} style={styles.statItem}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </GlassCard>

        <GlassCard style={styles.section}>
          <Text style={styles.sectionTitle}>设置</Text>
          <View style={styles.settingItems}>
            {[
              { icon: 'settings', label: '应用设置' },
              { icon: 'notifications', label: '通知设置' },
              { icon: 'heart', label: '健康数据' },
              { icon: 'help-circle', label: '帮助中心' },
              { icon: 'information-circle', label: '关于我们' },
            ].map((item, index) => (
              <View key={index} style={styles.settingItem}>
                <View style={styles.settingIcon}>
                  <Ionicons name={item.icon as any} size={20} color={Colors.dark.text} />
                </View>
                <Text style={styles.settingLabel}>{item.label}</Text>
                <Ionicons name="chevron-forward" size={16} color={Colors.dark.textMuted} />
              </View>
            ))}
          </View>
        </GlassCard>

        <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
          <Ionicons name="log-out" size={24} color={Colors.dark.error} />
          <Text style={styles.logoutText}>退出登录</Text>
        </TouchableOpacity>
      </ScrollView>

      <TabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  header: {
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.dark.text,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.dark.textSecondary,
  },
  profileCard: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(99, 102, 241, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  name: {
    fontSize: FontSize.xl,
    fontWeight: '600',
    color: Colors.dark.text,
    marginBottom: 2,
  },
  email: {
    fontSize: FontSize.sm,
    color: Colors.dark.textSecondary,
    marginBottom: 4,
  },
  level: {
    fontSize: FontSize.sm,
    color: Colors.dark.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: FontSize.md,
    color: Colors.dark.textSecondary,
    marginTop: Spacing.md,
  },
  loadingHint: {
    fontSize: FontSize.sm,
    color: Colors.dark.textMuted,
    marginTop: Spacing.sm,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.md,
  },
  logoutText: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.dark.error,
    marginLeft: Spacing.sm,
  },
  section: {
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.dark.text,
    marginBottom: Spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  statItem: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
  },
  statValue: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.dark.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
  },
  settingItems: {
    gap: Spacing.sm,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  settingLabel: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.dark.text,
  },
});
