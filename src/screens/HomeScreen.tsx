import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors, Spacing, FontSize, BorderRadius } from '../theme';
import { GlassCard, PrimaryButton, ProgressBar, Badge, ProgressRing, NutritionRing, TabBar } from '../components';
import { useAppStore } from '../store';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, dailyGoal } = useAppStore();

  const weekDays = ['一', '二', '三', '四', '五', '六', '日'];
  const weekStatus = [true, true, false, true, true, 'today', 'future'];

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={{ paddingTop: insets.top + Spacing.md, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>早安，{user?.name}！</Text>
            <Text style={styles.subGreeting}>今天状态如何？</Text>
          </View>
          <View style={styles.avatar}>
            <Ionicons name="person" size={20} color={Colors.dark.text} />
          </View>
        </View>

        <GlassCard style={styles.energyCard}>
          <View style={styles.energyHeader}>
            <View style={styles.energyTitleRow}>
              <Ionicons name="battery-charging" size={20} color={Colors.dark.success} />
              <Text style={styles.energyTitle}>能量储备</Text>
            </View>
            <Text style={styles.energyValue}>85%</Text>
          </View>
          <ProgressBar progress={0.85} color={Colors.dark.success} />
          <Text style={styles.energyHint}>基于昨日训练强度和睡眠</Text>
        </GlassCard>

        <GlassCard style={styles.workoutCard}>
          <View style={styles.workoutHeader}>
            <Badge label="今日训练" color={Colors.dark.primary} />
            <Text style={styles.dayLabel}>Day 12</Text>
          </View>
          
          <Text style={styles.workoutTitle}>胸部基础唤醒</Text>
          
          <View style={styles.workoutMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={16} color={Colors.dark.textSecondary} />
              <Text style={styles.metaText}>28 分钟</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="flame-outline" size={16} color={Colors.dark.textSecondary} />
              <Text style={styles.metaText}>180 千卡</Text>
            </View>
          </View>

          <PrimaryButton
            title="开始今日计划"
            onPress={() => router.push('/prep')}
            size="large"
            breathing
          />
        </GlassCard>

        <View style={styles.ringsRow}>
          <TouchableOpacity onPress={() => router.push('/nutrition')} activeOpacity={0.8}>
            <GlassCard style={styles.ringCard}>
              <View style={styles.ringHeader}>
                <Text style={styles.ringTitle}>今日营养</Text>
                <View style={styles.ringDots}>
                  <View style={[styles.dot, { backgroundColor: Colors.dark.protein }]} />
                  <View style={[styles.dot, { backgroundColor: Colors.dark.veg }]} />
                  <View style={[styles.dot, { backgroundColor: Colors.dark.carbs }]} />
                </View>
              </View>
              <View style={styles.ringContainer}>
                <NutritionRing 
                  protein={dailyGoal.protein / dailyGoal.proteinTarget}
                  veg={0.7}
                  carbs={0.6}
                />
                <Text style={styles.ringValue}>72%</Text>
              </View>
              <Text style={styles.ringHint}>蛋白质略少</Text>
            </GlassCard>
          </TouchableOpacity>

          <GlassCard style={styles.ringCard}>
            <View style={styles.ringHeader}>
              <Text style={styles.ringTitle}>今日步数</Text>
              <Ionicons name="footsteps" size={16} color={Colors.dark.primary} />
            </View>
            <View style={styles.ringContainer}>
              <ProgressRing progress={dailyGoal.steps / dailyGoal.stepsTarget}>
                <Text style={styles.stepsValue}>{dailyGoal.steps.toLocaleString()}</Text>
              </ProgressRing>
            </View>
            <Text style={styles.ringHint}>目标: {dailyGoal.stepsTarget.toLocaleString()}</Text>
          </GlassCard>
        </View>

        <GlassCard style={styles.weekCard}>
          <Text style={styles.weekTitle}>本周训练</Text>
          <View style={styles.weekRow}>
            {weekDays.map((day, index) => {
              const status = weekStatus[index];
              const isToday = status === 'today';
              
              return (
                <View key={day} style={styles.dayColumn}>
                  <View
                    style={[
                      styles.dayCircle,
                      status === true && styles.dayCompleted,
                      isToday && styles.dayToday,
                      status === false && styles.dayRest,
                    ]}
                  >
                    {status === true && <Ionicons name="checkmark" size={12} color={Colors.dark.success} />}
                    {status === false && !isToday && <Ionicons name="moon" size={10} color={Colors.dark.textMuted} />}
                    {isToday && <Text style={styles.todayText}>今</Text>}
                  </View>
                  <Text style={[styles.dayLabel, isToday && styles.todayLabel]}>{day}</Text>
                </View>
              );
            })}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  greeting: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.dark.text,
    marginBottom: 2,
  },
  subGreeting: {
    fontSize: FontSize.md,
    color: Colors.dark.textSecondary,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(99, 102, 241, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  energyCard: {
    marginBottom: Spacing.md,
  },
  energyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  energyTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  energyTitle: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.dark.text,
  },
  energyValue: {
    fontSize: FontSize.md,
    fontWeight: '700',
    color: Colors.dark.success,
  },
  energyHint: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
    marginTop: Spacing.sm,
  },
  workoutCard: {
    marginBottom: Spacing.md,
    padding: Spacing.lg,
  },
  workoutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  workoutTitle: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.dark.text,
    marginBottom: Spacing.sm,
  },
  workoutMeta: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: FontSize.md,
    color: Colors.dark.textSecondary,
  },
  dayLabel: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
  },
  ringsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  ringCard: {
    flex: 1,
    alignItems: 'center',
  },
  ringHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: Spacing.sm,
  },
  ringTitle: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.dark.text,
  },
  ringDots: {
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  ringContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringValue: {
    position: 'absolute',
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.dark.text,
  },
  stepsValue: {
    fontSize: FontSize.sm,
    fontWeight: '700',
    color: Colors.dark.text,
  },
  ringHint: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
    marginTop: Spacing.sm,
  },
  weekCard: {
    marginBottom: Spacing.md,
  },
  weekTitle: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.dark.text,
    marginBottom: Spacing.md,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayColumn: {
    alignItems: 'center',
    gap: 4,
  },
  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCompleted: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
  },
  dayToday: {
    backgroundColor: 'rgba(99, 102, 241, 0.3)',
    borderWidth: 2,
    borderColor: Colors.dark.primary,
  },
  dayRest: {
    backgroundColor: 'rgba(55, 65, 81, 0.5)',
  },
  todayText: {
    fontSize: FontSize.xs,
    fontWeight: '700',
    color: Colors.dark.primaryLight,
  },
  todayLabel: {
    color: Colors.dark.primary,
  },
});
