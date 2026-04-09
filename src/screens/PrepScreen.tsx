import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors, Spacing, FontSize, BorderRadius } from '../theme';
import { GlassCard, PrimaryButton } from '../components';

interface GearItem {
  id: string;
  name: string;
  quantity: string;
  icon: string;
  checked: boolean;
}

interface Exercise {
  id: string;
  name: string;
  sets: string;
  color: string[];
}

export default function PrepScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [warmupEnabled, setWarmupEnabled] = useState(true);
  const [gear, setGear] = useState<GearItem[]>([
    { id: '1', name: '瑜伽垫', quantity: 'x1', icon: 'layers', checked: true },
    { id: '2', name: '哑铃', quantity: '2kg x2', icon: 'barbell', checked: true },
    { id: '3', name: '水杯', quantity: '装满水', icon: 'water', checked: false },
    { id: '4', name: '手机支架', quantity: '可选', icon: 'phone-portrait', checked: true },
  ]);

  const exercises: Exercise[] = [
    { id: '1', name: '俯卧撑', sets: '3组 x 12次', color: ['#6366f1', '#a855f7'] },
    { id: '2', name: '哑铃飞鸟', sets: '3组 x 10次', color: ['#a855f7', '#ec4899'] },
    { id: '3', name: '平板支撑', sets: '3组 x 30秒', color: ['#ec4899', '#ef4444'] },
    { id: '4', name: '上斜推举', sets: '3组 x 12次', color: ['#ef4444', '#f97316'] },
  ];

  const toggleGear = (id: string) => {
    setGear(gear.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const checkedCount = gear.filter(item => item.checked).length;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Stack.Screen 
        options={{
          headerShown: true,
          headerTransparent: true,
          headerTitle: '训练整备',
          headerTintColor: Colors.dark.text,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={24} color={Colors.dark.textSecondary} />
            </TouchableOpacity>
          ),
        }}
      />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={{ paddingTop: 100, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>准备好了吗？</Text>
          <Text style={styles.subtitle}>检查装备，预览动作，建立心理预期</Text>
        </View>

        <GlassCard style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="construct" size={18} color={Colors.dark.primary} />
              <Text style={styles.sectionTitle}>器材清单</Text>
            </View>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{checkedCount}/{gear.length} 已准备</Text>
            </View>
          </View>

          {gear.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.gearItem, item.checked && styles.gearItemChecked]}
              onPress={() => toggleGear(item.id)}
              activeOpacity={0.7}
            >
              <View style={styles.gearLeft}>
                <View style={styles.gearIcon}>
                  <Ionicons name={item.icon as any} size={18} color={Colors.dark.text} />
                </View>
                <View>
                  <Text style={styles.gearName}>{item.name}</Text>
                  <Text style={styles.gearQuantity}>{item.quantity}</Text>
                </View>
              </View>
              <View style={[styles.checkCircle, item.checked && styles.checkCircleActive]}>
                {item.checked && <Ionicons name="checkmark" size={12} color={Colors.dark.text} />}
              </View>
            </TouchableOpacity>
          ))}
        </GlassCard>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="play-circle" size={18} color={Colors.dark.primary} />
              <Text style={styles.sectionTitle}>动作预览</Text>
            </View>
            <Text style={styles.exerciseCount}>{exercises.length} 个动作</Text>
          </View>

          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.exerciseScroll}
          >
            {exercises.map((exercise) => (
              <View key={exercise.id} style={styles.exerciseCard}>
                <LinearGradient
                  colors={exercise.color as any}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.exerciseGradient}
                >
                  <Ionicons name="fitness" size={24} color={Colors.dark.text} />
                </LinearGradient>
                <View style={styles.exerciseInfo}>
                  <Text style={styles.exerciseName}>{exercise.name}</Text>
                  <Text style={styles.exerciseSets}>{exercise.sets}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        <GlassCard style={styles.warmupCard}>
          <View style={styles.warmupRow}>
            <View style={styles.warmupLeft}>
              <LinearGradient
                colors={['#f97316', '#ef4444']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.warmupIcon}
              >
                <Ionicons name="flame" size={20} color={Colors.dark.text} />
              </LinearGradient>
              <View>
                <Text style={styles.warmupTitle}>包含热身</Text>
                <Text style={styles.warmupDesc}>3分钟动态拉伸</Text>
              </View>
            </View>
            <Switch
              value={warmupEnabled}
              onValueChange={setWarmupEnabled}
              trackColor={{ false: '#374151', true: Colors.dark.primary }}
              thumbColor={Colors.dark.text}
            />
          </View>
          <View style={styles.warmupHint}>
            <Ionicons name="information-circle" size={14} color={Colors.dark.textSecondary} />
            <Text style={styles.warmupHintText}>热身可降低受伤风险，提升训练效果</Text>
          </View>
        </GlassCard>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <PrimaryButton
          title="一切就绪，进入训练"
          onPress={() => router.push('/workout')}
          size="large"
          icon={<Ionicons name="arrow-forward" size={20} color={Colors.dark.text} />}
        />
      </View>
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
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.dark.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSize.md,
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
    paddingHorizontal: Spacing.xs,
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
  countBadge: {
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  countText: {
    fontSize: FontSize.xs,
    color: Colors.dark.primary,
  },
  exerciseCount: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
  },
  gearItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
  },
  gearItemChecked: {
    opacity: 0.5,
  },
  gearLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  gearIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gearName: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.dark.text,
  },
  gearQuantity: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleActive: {
    backgroundColor: Colors.dark.success,
  },
  exerciseScroll: {
    gap: Spacing.sm,
  },
  exerciseCard: {
    width: 140,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  exerciseGradient: {
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exerciseInfo: {
    padding: Spacing.sm,
  },
  exerciseName: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.dark.text,
  },
  exerciseSets: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
    marginTop: 2,
  },
  warmupCard: {
    marginBottom: Spacing.md,
  },
  warmupRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  warmupLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  warmupIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  warmupTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.dark.text,
  },
  warmupDesc: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
  },
  warmupHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  warmupHintText: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    backgroundColor: Colors.dark.background,
  },
});
