import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { Colors, Spacing, FontSize, BorderRadius } from '../theme';
import { GlassCard, ProgressBar } from '../components';

// Helper function for haptic feedback (only on native platforms)
const triggerHaptic = (type: 'success' | 'light') => {
  if (Platform.OS === 'web') return;
  try {
    if (type === 'success') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  } catch (error) {
    // Haptics not available, ignore
  }
};

export default function WorkoutScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const [currentSet, setCurrentSet] = useState(2);
  const [totalSets] = useState(3);
  const [weight, setWeight] = useState(4);
  const [reps, setReps] = useState(10);
  const [showRest, setShowRest] = useState(false);
  const [restTime, setRestTime] = useState(60);
  const [showDrawer, setShowDrawer] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (showRest && restTime > 0) {
      interval = setInterval(() => {
        setRestTime((prev) => prev - 1);
      }, 1000);
    } else if (restTime === 0) {
      handleEndRest();
    }
    return () => clearInterval(interval);
  }, [showRest, restTime]);

  const handleCompleteSet = () => {
    triggerHaptic('success');
    
    if (currentSet >= totalSets) {
      router.push('/post-review');
      return;
    }
    
    setShowRest(true);
    setRestTime(60);
  };

  const handleEndRest = () => {
    setShowRest(false);
    setCurrentSet((prev) => prev + 1);
    setRestTime(60);
  };

  const handleSkipRest = () => {
    handleEndRest();
  };

  const handleAddRest = () => {
    setRestTime((prev) => prev + 30);
  };

  const adjustValue = (type: 'weight' | 'reps', delta: number) => {
    triggerHaptic('light');
    if (type === 'weight') {
      setWeight((prev) => Math.max(0, prev + delta));
    } else {
      setReps((prev) => Math.max(0, prev + delta));
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Stack.Screen 
        options={{
          headerShown: true,
          headerTransparent: true,
          headerTitle: '训练中',
          headerTintColor: Colors.dark.text,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="chevron-back" size={24} color={Colors.dark.textSecondary} />
            </TouchableOpacity>
          ),
        }}
      />

      <View style={[styles.progressSection, { paddingTop: 100 }]}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressText}>动作 2/4</Text>
          <Text style={styles.progressText}>剩余 18 分钟</Text>
        </View>
        <ProgressBar progress={0.35} />
      </View>

      <View style={styles.content}>
        <GlassCard style={styles.videoCard}>
          <LinearGradient
            colors={['#1e1b4b', '#312e81']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.videoPlaceholder}
          >
            <Ionicons name="play-circle" size={48} color="rgba(255,255,255,0.5)" />
            <Text style={styles.videoText}>哑铃飞鸟演示</Text>
          </LinearGradient>
          <View style={styles.tipBadge}>
            <Ionicons name="bulb" size={12} color="#713f12" />
            <Text style={styles.tipText}>核心收紧</Text>
          </View>
        </GlassCard>

        <Text style={styles.setLabel}>第 {currentSet} / {totalSets} 组</Text>

        <View style={styles.inputRow}>
          <GlassCard style={styles.inputCard}>
            <Text style={styles.inputLabel}>重量 (kg)</Text>
            <View style={styles.inputControls}>
              <TouchableOpacity 
                style={styles.controlBtn}
                onPress={() => adjustValue('weight', -1)}
              >
                <Ionicons name="remove" size={20} color={Colors.dark.text} />
              </TouchableOpacity>
              <Text style={styles.inputValue}>{weight}</Text>
              <TouchableOpacity 
                style={styles.controlBtn}
                onPress={() => adjustValue('weight', 1)}
              >
                <Ionicons name="add" size={20} color={Colors.dark.text} />
              </TouchableOpacity>
            </View>
            <Text style={styles.inputHint}>上次: 4kg</Text>
          </GlassCard>

          <GlassCard style={styles.inputCard}>
            <Text style={styles.inputLabel}>次数</Text>
            <View style={styles.inputControls}>
              <TouchableOpacity 
                style={styles.controlBtn}
                onPress={() => adjustValue('reps', -1)}
              >
                <Ionicons name="remove" size={20} color={Colors.dark.text} />
              </TouchableOpacity>
              <Text style={styles.inputValue}>{reps}</Text>
              <TouchableOpacity 
                style={styles.controlBtn}
                onPress={() => adjustValue('reps', 1)}
              >
                <Ionicons name="add" size={20} color={Colors.dark.text} />
              </TouchableOpacity>
            </View>
            <Text style={styles.inputHint}>目标: 10次</Text>
          </GlassCard>
        </View>

        <TouchableOpacity style={styles.completeBtn} onPress={handleCompleteSet}>
          <LinearGradient
            colors={['#22c55e', '#16a34a']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.completeGradient}
          >
            <Ionicons name="checkmark-circle" size={24} color={Colors.dark.text} />
            <Text style={styles.completeText}>完成本组</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.emergencyBtn} onPress={() => setShowDrawer(true)}>
          <Ionicons name="alert-circle" size={14} color={Colors.dark.textMuted} />
          <Text style={styles.emergencyText}>我不行了 / 换动作</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={showRest} transparent animationType="fade">
        <LinearGradient
          colors={['#1e3a5f', '#0f172a']}
          style={styles.restOverlay}
        >
          <Text style={styles.restLabel}>休息中</Text>
          <Text style={styles.restCountdown}>{restTime}</Text>
          <Text style={styles.restHint}>准备下一组</Text>
          
          <View style={styles.restActions}>
            <TouchableOpacity style={styles.restBtn} onPress={handleSkipRest}>
              <Text style={styles.restBtnText}>跳过休息</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.restBtn} onPress={handleAddRest}>
              <Text style={styles.restBtnText}>+30秒</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Modal>

      <Modal visible={showDrawer} transparent animationType="slide">
        <View style={styles.drawerOverlay}>
          <TouchableOpacity style={styles.drawerBackdrop} onPress={() => setShowDrawer(false)} />
          <View style={[styles.drawer, { paddingBottom: insets.bottom + Spacing.lg }]}>
            <View style={styles.drawerHandle} />
            <Text style={styles.drawerTitle}>遇到什么问题了？</Text>
            
            {[
              { icon: 'barbell', label: '动作太难', desc: '重量太重或动作做不到位', color: '#ef4444' },
              { icon: 'construct', label: '器械被占', desc: '需要的器材无法使用', color: '#eab308' },
              { icon: 'heart', label: '身体不适', desc: '感到疼痛或不适', color: '#f97316' },
            ].map((item, index) => (
              <TouchableOpacity key={index} style={styles.drawerItem}>
                <View style={[styles.drawerIcon, { backgroundColor: `${item.color}20` }]}>
                  <Ionicons name={item.icon as any} size={18} color={item.color} />
                </View>
                <View style={styles.drawerItemContent}>
                  <Text style={styles.drawerItemLabel}>{item.label}</Text>
                  <Text style={styles.drawerItemDesc}>{item.desc}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={Colors.dark.textMuted} />
              </TouchableOpacity>
            ))}
            
            <TouchableOpacity style={styles.drawerCancel} onPress={() => setShowDrawer(false)}>
              <Text style={styles.drawerCancelText}>取消</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  progressSection: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  progressText: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  videoCard: {
    marginBottom: Spacing.md,
    overflow: 'hidden',
  },
  videoPlaceholder: {
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.xl,
  },
  videoText: {
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.5)',
    marginTop: Spacing.sm,
  },
  tipBadge: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#fbbf24',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  tipText: {
    fontSize: FontSize.xs,
    fontWeight: '600',
    color: '#713f12',
  },
  setLabel: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.dark.primary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  inputRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  inputCard: {
    flex: 1,
    alignItems: 'center',
  },
  inputLabel: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
    marginBottom: Spacing.sm,
  },
  inputControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  controlBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputValue: {
    fontSize: 48,
    fontWeight: '700',
    color: Colors.dark.text,
    minWidth: 60,
    textAlign: 'center',
  },
  inputHint: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
    marginTop: Spacing.xs,
  },
  completeBtn: {
    marginBottom: Spacing.md,
  },
  completeGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.xl,
  },
  completeText: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.dark.text,
  },
  emergencyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
  },
  emergencyText: {
    fontSize: FontSize.md,
    color: Colors.dark.textMuted,
    textDecorationLine: 'underline',
  },
  restOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restLabel: {
    fontSize: FontSize.lg,
    color: '#93c5fd',
    marginBottom: Spacing.md,
  },
  restCountdown: {
    fontSize: 120,
    fontWeight: '700',
    color: Colors.dark.text,
  },
  restHint: {
    fontSize: FontSize.md,
    color: Colors.dark.textSecondary,
    marginTop: Spacing.md,
  },
  restActions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.xxl,
  },
  restBtn: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: BorderRadius.full,
  },
  restBtnText: {
    fontSize: FontSize.md,
    color: Colors.dark.text,
  },
  drawerOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  drawerBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  drawer: {
    backgroundColor: '#1f2937',
    borderTopLeftRadius: BorderRadius.xxl,
    borderTopRightRadius: BorderRadius.xxl,
    padding: Spacing.lg,
  },
  drawerHandle: {
    width: 48,
    height: 4,
    backgroundColor: '#4b5563',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Spacing.md,
  },
  drawerTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.dark.text,
    marginBottom: Spacing.md,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
  },
  drawerIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  drawerItemContent: {
    flex: 1,
  },
  drawerItemLabel: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.dark.text,
  },
  drawerItemDesc: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
  },
  drawerCancel: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
    marginTop: Spacing.sm,
  },
  drawerCancelText: {
    fontSize: FontSize.md,
    color: Colors.dark.textSecondary,
  },
});
