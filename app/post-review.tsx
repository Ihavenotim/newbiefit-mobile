import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize } from '../src/theme';

export default function PostReviewScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.trophyIcon}>
          <Ionicons name="trophy" size={40} color={Colors.dark.text} />
        </View>
        <Text style={styles.title}>太棒了！</Text>
        <Text style={styles.subtitle}>你完成了今日训练计划</Text>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>28</Text>
            <Text style={styles.statLabel}>分钟</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>180</Text>
            <Text style={styles.statLabel}>千卡</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>520</Text>
            <Text style={styles.statLabel}>总重量(kg)</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.completeBtn}
          onPress={() => router.push('/progress')}
        >
          <Text style={styles.completeBtnText}>完成复盘</Text>
          <Ionicons name="arrow-forward" size={20} color={Colors.dark.text} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  trophyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'linear-gradient(135deg, #22c55e, #16a34a)',
    alignItems: 'center',
    justifyContent: 'center',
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
    marginBottom: Spacing.xl,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  statItem: {
    alignItems: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
  },
  statValue: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.dark.text,
  },
  statLabel: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
  },
  completeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.dark.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: Spacing.lg,
  },
  completeBtnText: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.dark.text,
  },
});
