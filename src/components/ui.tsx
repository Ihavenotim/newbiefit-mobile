import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, FontSize, BorderRadius, Shadows } from '../theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  gradient?: boolean;
}

export function GlassCard({ children, style, onPress, gradient }: GlassCardProps) {
  const content = (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );

  if (gradient) {
    return (
      <LinearGradient
        colors={['rgba(99, 102, 241, 0.3)', 'rgba(168, 85, 247, 0.3)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradientCard, style]}
      >
        {children}
      </LinearGradient>
    );
  }

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  icon?: React.ReactNode;
  size?: 'normal' | 'large';
  breathing?: boolean;
}

export function PrimaryButton({ title, onPress, icon, size = 'normal', breathing }: PrimaryButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <LinearGradient
        colors={['#6366f1', '#a855f7']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.primaryButton,
          size === 'large' && styles.primaryButtonLarge,
          breathing && styles.breathing,
        ]}
      >
        {icon}
        <Text style={styles.primaryButtonText}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

interface ProgressBarProps {
  progress: number;
  color?: string;
  height?: number;
}

export function ProgressBar({ progress, color = Colors.dark.primary, height = 8 }: ProgressBarProps) {
  return (
    <View style={[styles.progressContainer, { height }]}>
      <View 
        style={[
          styles.progressFill, 
          { width: `${Math.min(progress * 100, 100)}%`, backgroundColor: color, height }
        ]} 
      />
    </View>
  );
}

interface BadgeProps {
  label: string;
  color?: string;
  icon?: string;
}

export function Badge({ label, color = Colors.dark.primary, icon }: BadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor: `${color}20` }]}>
      {icon && <Text style={styles.badgeIcon}>{icon}</Text>}
      <Text style={[styles.badgeText, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.dark.card,
    borderWidth: 1,
    borderColor: Colors.dark.cardBorder,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
  },
  gradientCard: {
    borderRadius: BorderRadius.xxl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.5)',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.xl,
    ...Shadows.medium,
  },
  primaryButtonLarge: {
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.xxl,
  },
  primaryButtonText: {
    color: Colors.dark.text,
    fontSize: FontSize.lg,
    fontWeight: '600',
  },
  breathing: {
    shadowColor: Colors.dark.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 5,
  },
  progressContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    borderRadius: BorderRadius.full,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  badgeIcon: {
    fontSize: FontSize.xs,
  },
  badgeText: {
    fontSize: FontSize.xs,
    fontWeight: '500',
  },
});
