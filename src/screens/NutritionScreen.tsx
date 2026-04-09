import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { Colors, Spacing, FontSize, BorderRadius } from '../theme';
import { GlassCard, TabBar } from '../components';

const foodData = {
  protein: [
    { name: '鸡胸肉', cal: '165千卡/100g' },
    { name: '牛肉', cal: '250千卡/100g' },
    { name: '鸡蛋', cal: '155千卡/100g' },
    { name: '三文鱼', cal: '208千卡/100g' },
  ],
  veg: [
    { name: '西兰花', cal: '34千卡/100g' },
    { name: '菠菜', cal: '23千卡/100g' },
    { name: '胡萝卜', cal: '41千卡/100g' },
    { name: '番茄', cal: '18千卡/100g' },
  ],
  carbs: [
    { name: '米饭', cal: '130千卡/100g' },
    { name: '全麦面包', cal: '247千卡/100g' },
    { name: '红薯', cal: '86千卡/100g' },
    { name: '燕麦', cal: '389千卡/100g' },
  ],
};

export default function NutritionScreen() {
  const insets = useSafeAreaInsets();
  const [showDrawer, setShowDrawer] = useState(false);
  const [selectedType, setSelectedType] = useState<'protein' | 'veg' | 'carbs'>('protein');

  const openDrawer = (type: 'protein' | 'veg' | 'carbs') => {
    setSelectedType(type);
    setShowDrawer(true);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={{ paddingTop: insets.top + Spacing.md, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>饮食管理</Text>
          <Text style={styles.subtitle}>简单记录，科学配比</Text>
        </View>

        <GlassCard style={styles.plateCard}>
          <Text style={styles.plateTitle}>今日餐盘</Text>
          
          <View style={styles.plateContainer}>
            <View style={styles.plate}>
              <TouchableOpacity 
                style={[styles.plateSection, styles.proteinSection]}
                onPress={() => openDrawer('protein')}
              />
              <TouchableOpacity 
                style={[styles.plateSection, styles.vegSection]}
                onPress={() => openDrawer('veg')}
              />
              <TouchableOpacity 
                style={[styles.plateSection, styles.carbsSection]}
                onPress={() => openDrawer('carbs')}
              />
              <View style={styles.plateCenter}>
                <Ionicons name="restaurant" size={24} color={Colors.dark.textMuted} />
              </View>
            </View>
          </View>

          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: Colors.dark.protein }]} />
              <Text style={styles.legendText}>蛋白质</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: Colors.dark.veg }]} />
              <Text style={styles.legendText}>蔬菜</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: Colors.dark.carbs }]} />
              <Text style={styles.legendText}>碳水</Text>
            </View>
          </View>
          
          <Text style={styles.plateHint}>点击餐盘区域添加食物</Text>
        </GlassCard>

        <GlassCard style={styles.cameraCard}>
          <View style={styles.cameraHeader}>
            <View style={styles.cameraTitleRow}>
              <Ionicons name="camera" size={18} color={Colors.dark.primary} />
              <Text style={styles.cameraTitle}>AI 智能识别</Text>
            </View>
            <View style={styles.betaBadge}>
              <Text style={styles.betaText}>Beta</Text>
            </View>
          </View>

          <TouchableOpacity activeOpacity={0.8}>
            <LinearGradient
              colors={['#6366f1', '#a855f7']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.cameraBtn}
            >
              <Ionicons name="camera" size={24} color={Colors.dark.text} />
              <Text style={styles.cameraBtnText}>拍一下你的晚餐</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.resultCard}>
            <View style={styles.resultIcon}>
              <Ionicons name="restaurant" size={24} color={Colors.dark.text} />
            </View>
            <View style={styles.resultContent}>
              <View style={styles.resultHeader}>
                <Text style={styles.resultName}>鸡胸肉沙拉</Text>
                <View style={styles.greenLight} />
              </View>
              <Text style={styles.resultMeta}>蛋白质: 35g | 碳水: 25g | 脂肪: 8g</Text>
              <View style={styles.resultTags}>
                <View style={styles.greenTag}>
                  <Text style={styles.greenTagText}>绿灯</Text>
                </View>
                <Text style={styles.resultHint}>完美配比</Text>
              </View>
            </View>
          </View>
        </GlassCard>

        <GlassCard style={styles.orderCard}>
          <View style={styles.orderHeader}>
            <Ionicons name="restaurant" size={18} color="#f97316" />
            <Text style={styles.orderTitle}>点餐助手</Text>
          </View>

          <View style={styles.searchBox}>
            <Ionicons name="search" size={18} color={Colors.dark.textMuted} />
            <Text style={styles.searchPlaceholder}>搜索餐厅或菜品...</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsScroll}>
            {['减脂外卖', '便利店', '轻食', '咖啡'].map((tag, index) => (
              <TouchableOpacity 
                key={tag}
                style={[styles.tag, index === 0 && styles.tagActive]}
              >
                <Ionicons 
                  name={index === 0 ? 'flame' : index === 1 ? 'storefront' : index === 2 ? 'leaf' : 'cafe'} 
                  size={14} 
                  color={index === 0 ? Colors.dark.primaryLight : Colors.dark.textMuted} 
                />
                <Text style={[styles.tagText, index === 0 && styles.tagTextActive]}>{tag}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.recommendList}>
            {[
              { name: '赛百味 火鸡胸三明治', cal: '320 千卡', status: '绿灯' },
              { name: '肯德基 烤鸡胸肉', cal: '280 千卡', status: '黄灯' },
            ].map((item, index) => (
              <TouchableOpacity key={index} style={styles.recommendItem}>
                <View style={styles.recommendIcon}>
                  <Ionicons name="leaf" size={20} color={Colors.dark.text} />
                </View>
                <View style={styles.recommendContent}>
                  <Text style={styles.recommendName}>{item.name}</Text>
                  <Text style={styles.recommendCal}>{item.cal} · {item.status}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={Colors.dark.textMuted} />
              </TouchableOpacity>
            ))}
          </View>
        </GlassCard>
      </ScrollView>

      <Modal visible={showDrawer} transparent animationType="slide">
        <View style={styles.drawerOverlay}>
          <TouchableOpacity style={styles.drawerBackdrop} onPress={() => setShowDrawer(false)} />
          <View style={[styles.drawer, { paddingBottom: insets.bottom + Spacing.lg }]}>
            <View style={styles.drawerHandle} />
            <Text style={styles.drawerTitle}>
              添加{selectedType === 'protein' ? '蛋白质' : selectedType === 'veg' ? '蔬菜' : '碳水'}
            </Text>
            
            {foodData[selectedType].map((food, index) => (
              <TouchableOpacity key={index} style={styles.foodItem}>
                <View style={styles.foodIcon}>
                  <Ionicons name="restaurant" size={16} color={Colors.dark.text} />
                </View>
                <View style={styles.foodContent}>
                  <Text style={styles.foodName}>{food.name}</Text>
                  <Text style={styles.foodCal}>{food.cal}</Text>
                </View>
                <Ionicons name="add" size={20} color={Colors.dark.primary} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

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
  plateCard: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  plateTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.dark.text,
    marginBottom: Spacing.md,
  },
  plateContainer: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  plate: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#2a2a3e',
    position: 'relative',
    overflow: 'hidden',
  },
  plateSection: {
    position: 'absolute',
    width: 100,
    height: 100,
  },
  proteinSection: {
    top: 0,
    right: 0,
    backgroundColor: Colors.dark.protein,
    borderTopRightRadius: 100,
  },
  vegSection: {
    bottom: 0,
    left: 0,
    backgroundColor: Colors.dark.veg,
    borderBottomLeftRadius: 100,
  },
  carbsSection: {
    top: 0,
    left: 0,
    backgroundColor: Colors.dark.carbs,
    borderTopLeftRadius: 100,
  },
  plateCenter: {
    position: 'absolute',
    top: 60,
    left: 60,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  legend: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
  },
  plateHint: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
  },
  cameraCard: {
    marginBottom: Spacing.md,
  },
  cameraHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  cameraTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  cameraTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.dark.text,
  },
  betaBadge: {
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  betaText: {
    fontSize: FontSize.xs,
    color: Colors.dark.primary,
  },
  cameraBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
  },
  cameraBtnText: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.dark.text,
  },
  resultCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  resultIcon: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.md,
    backgroundColor: 'linear-gradient(135deg, #f97316, #ef4444)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  resultContent: {
    flex: 1,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: 2,
  },
  resultName: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.dark.text,
  },
  greenLight: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.dark.success,
    shadowColor: Colors.dark.success,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
  },
  resultMeta: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
    marginBottom: Spacing.xs,
  },
  resultTags: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  greenTag: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  greenTagText: {
    fontSize: FontSize.xs,
    color: Colors.dark.success,
  },
  resultHint: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
  },
  orderCard: {
    marginBottom: Spacing.md,
  },
  orderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  orderTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.dark.text,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
  },
  searchPlaceholder: {
    fontSize: FontSize.md,
    color: Colors.dark.textMuted,
    marginLeft: Spacing.sm,
  },
  tagsScroll: {
    marginBottom: Spacing.md,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.sm,
  },
  tagActive: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
  },
  tagText: {
    fontSize: FontSize.sm,
    color: Colors.dark.textMuted,
  },
  tagTextActive: {
    color: Colors.dark.primaryLight,
  },
  recommendList: {
    gap: Spacing.sm,
  },
  recommendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  recommendIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  recommendContent: {
    flex: 1,
  },
  recommendName: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.dark.text,
  },
  recommendCal: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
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
    maxHeight: '60%',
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
  foodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
  },
  foodIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  foodContent: {
    flex: 1,
  },
  foodName: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.dark.text,
  },
  foodCal: {
    fontSize: FontSize.xs,
    color: Colors.dark.textMuted,
  },
});
