import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { Colors, Spacing, FontSize, BorderRadius } from '../theme';
import { GlassCard, ProgressBar, TabBar } from '../components';
import { useAppStore } from '../store';

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();
  const { user, achievements } = useAppStore();

  const stats = [
    { label: '总训练次数', value: '16', unit: '次' },
    { label: '总训练时长', value: '8.5', unit: '小时' },
    { label: '消耗热量', value: '3,240', unit: '千卡' },
    { label: '完成计划', value: '89', unit: '%' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={{ paddingTop: insets.top + Spacing.md, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>进化中心</Text>
          <Text style={styles.subtitle}>见证你的成长</Text>
        </View>

        <LinearGradient
          colors={['rgba(99, 102, 241, 0.3)', 'rgba(168, 85, 247, 0.3)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.rankCard}
        >
          <View style={styles.rankHeader}>
            <View style={styles.rankIcon}>
              <Ionicons name="medal" size={28} color={Colors.dark.text} />
            </View>
            <View>
              <Text style={styles.rankLabel}>当前等级</Text>
              <Text style={styles.rankTitle}>{user?.rank}</Text>
              <Text style={styles.rankLevel}>Lv.{user?.level}</Text>
            </View>
          </View>
          
          <View style={styles.xpSection}>
            <View style={styles.xpHeader}>
              <Text style={styles.xpLabel}>经验值</Text>
              <Text style={styles.xpValue}>{user?.xp?.toLocaleString()} / {user?.xpToNext?.toLocaleString()} XP</Text>
            </View>
            <ProgressBar progress={(user?.xp || 0) / (user?.xpToNext || 1)} />
          </View>
          
          <Text style={styles.xpHint}>再获得 750 XP 升级为「健身达人」</Text>
        </LinearGradient>

        <GlassCard style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="trophy" size={18} color="#fbbf24" />
              <Text style={styles.sectionTitle}>成就徽章</Text>
            </View>
            <Text style={styles.achievementCount}>8/15</Text>
          </View>
          
          <View style={styles.badgesGrid}>
            {achievements.map((achievement) => (
              <View key={achievement.id} style={styles.badgeItem}>
                <View style={[styles.badgeCircle, !achievement.unlocked && styles.badgeLocked]}>
                  <Ionicons 
                    name={achievement.icon as any} 
                    size={20} 
                    color={achievement.unlocked ? Colors.dark.text : Colors.dark.textMuted} 
                  />
                </View>
                <Text style={[styles.badgeName, !achievement.unlocked && styles.badgeNameLocked]}>
                  {achievement.name}
                </Text>
              </View>
            ))}
          </View>
        </GlassCard>

        <GlassCard style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="images" size={18} color="#ec4899" />
            <Text style={styles.sectionTitle}>身材对比</Text>
          </View>
          
          <View style={styles.photoRow}>
            <View style={styles.photoCard}>
              <View style={styles.photoPlaceholder}>
                <Ionicons name="camera" size={24} color={Colors.dark.textMuted} />
                <Text style={styles.photoLabel}>Day 1</Text>
                <Text style={styles.photoDate}>2024.01.01</Text>
              </View>
            </View>
            
            <View style={[styles.photoCard, styles.photoCardActive]}>
              <LinearGradient
                colors={['#6366f1', '#a855f7']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.photoGradient}
              >
                <Ionicons name="person" size={24} color="rgba(255,255,255,0.5)" />
                <Text style={styles.photoLabelActive}>Day 30</Text>
                <Text style={styles.photoDateActive}>现在</Text>
              </LinearGradient>
              <View style={styles.weightBadge}>
                <Text style={styles.weightText}>-2.5kg</Text>
              </View>
            </View>
          </View>
          
          <TouchableOpacity style={styles.addPhotoBtn}>
            <Ionicons name="camera" size={18} color={Colors.dark.primary} />
            <Text style={styles.addPhotoText}>记录今日身材</Text>
          </TouchableOpacity>
        </GlassCard>

        <GlassCard style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="trending-up" size={18} color={Colors.dark.success} />
            <Text style={styles.sectionTitle}>力量增长趋势</Text>
          </View>
          
          <View style={styles.chartPlaceholder}>
            <View style={styles.chartLine} />
            <View style={styles.chartPoints}>
              <View style={[styles.chartPoint, styles.chartPointStart]} />
              <View style={[styles.chartPoint, styles.chartPointMid]} />
              <View style={[styles.chartPoint, styles.chartPointEnd]} />
            </View>
          </View>
          
          <View style={styles.chartLabels}>
            <Text style={styles.chartLabel}>第1周</Text>
            <Text style={styles.chartLabel}>第2周</Text>
            <Text style={styles.chartLabel}>第3周</Text>
            <Text style={styles.chartLabel}>第4周</Text>
          </View>
          
          <View style={styles.progressCard}>
            <Ionicons name="arrow-up" size={18} color={Colors.dark.success} />
            <View>
              <Text style={styles.progressTitle}>本月进步 +15kg</Text>
              <Text style={styles.progressHint}>比上个月提升 42%</Text>
            </View>
          </View>
        </GlassCard>

        <GlassCard style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="calendar" size={18} color="#3b82f6" />
            <Text style={styles.sectionTitle}>本月统计</Text>
          </View>
          
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <Text style={styles.statValue}>
                  {stat.value}
                  <Text style={styles.statUnit}>{stat.unit}</Text>
                </Text>
              </View>
            ))}
          </View>
        </GlassCard>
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
  rankCard: {
    borderRadius: BorderRadius.xxl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.5)',
  },
  rankHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  rankIcon: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.lg,
    backgroundColor: 'rgba(99, 102, 241, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankLabel: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
  },
  rankTitle: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.dark.text,
  },
  rankLevel: {
    fontSize: FontSize.xs,
    color: Colors.dark.primary,
  },
  xpSection: {
    marginBottom: Spacing.sm,
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  xpLabel: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
  },
  xpValue: {
    fontSize: FontSize.xs,
    color: Colors.dark.text,
  },
  xpHint: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
  },
  section: {
    marginBottom: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.dark.text,
  },
  achievementCount: {
    fontSize: FontSize.xs,
    color: Colors.dark.primary,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  badgeItem: {
    alignItems: 'center',
    width: '18%',
  },
  badgeCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'linear-gradient(135deg, #fbbf24, #f97316)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  badgeLocked: {
    backgroundColor: '#374151',
    opacity: 0.5,
  },
  badgeName: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
    textAlign: 'center',
  },
  badgeNameLocked: {
    color: Colors.dark.textMuted,
  },
  photoRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  photoCard: {
    flex: 1,
    height: 160,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  photoCardActive: {
    position: 'relative',
  },
  photoPlaceholder: {
    flex: 1,
    backgroundColor: 'rgba(55, 65, 81, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoLabel: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
    marginTop: Spacing.sm,
  },
  photoLabelActive: {
    fontSize: FontSize.xs,
    color: Colors.dark.text,
    marginTop: Spacing.sm,
  },
  photoDate: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
  },
  photoDateActive: {
    fontSize: FontSize.xs,
    color: 'rgba(255,255,255,0.7)',
  },
  weightBadge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: Colors.dark.success,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  weightText: {
    fontSize: FontSize.xs,
    color: Colors.dark.text,
  },
  addPhotoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  addPhotoText: {
    fontSize: FontSize.md,
    color: Colors.dark.primary,
  },
  chartPlaceholder: {
    height: 160,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
    position: 'relative',
  },
  chartLine: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    height: 2,
    backgroundColor: Colors.dark.primary,
    transform: [{ rotate: '-10deg' }],
  },
  chartPoints: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  chartPoint: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.dark.primary,
  },
  chartPointStart: {
    backgroundColor: Colors.dark.primary,
  },
  chartPointMid: {
    backgroundColor: Colors.dark.primary,
  },
  chartPointEnd: {
    backgroundColor: Colors.dark.success,
  },
  chartLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
  },
  chartLabel: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
  },
  progressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.md,
  },
  progressTitle: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.dark.success,
  },
  progressHint: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  statCard: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  statLabel: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
    marginBottom: Spacing.xs,
  },
  statValue: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.dark.text,
  },
  statUnit: {
    fontSize: FontSize.sm,
    fontWeight: '400',
    color: Colors.dark.textMuted,
  },
});
