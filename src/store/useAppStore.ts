import { create } from 'zustand';
import { User, Workout, DailyGoal, Achievement, NutritionEntry } from '../types';

interface AppState {
  user: User | null;
  currentWorkout: Workout | null;
  dailyGoal: DailyGoal;
  achievements: Achievement[];
  nutritionLog: NutritionEntry[];
  
  setUser: (user: User) => void;
  setCurrentWorkout: (workout: Workout | null) => void;
  updateDailyGoal: (goal: Partial<DailyGoal>) => void;
  addNutritionEntry: (entry: NutritionEntry) => void;
  unlockAchievement: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: {
    id: '1',
    name: 'Alex',
    level: 3,
    xp: 1250,
    xpToNext: 2000,
    rank: '健身学徒',
  },
  currentWorkout: null,
  dailyGoal: {
    steps: 6432,
    stepsTarget: 10000,
    calories: 180,
    caloriesTarget: 500,
    protein: 45,
    proteinTarget: 120,
  },
  achievements: [
    { id: '1', name: '连续7天', description: '连续训练7天', icon: 'fire', unlocked: true },
    { id: '2', name: '健康饮食', description: '完成一周健康饮食', icon: 'leaf', unlocked: true },
    { id: '3', name: '力量突破', description: '突破个人记录', icon: 'dumbbell', unlocked: true },
    { id: '4', name: '有氧达人', description: '完成10次有氧训练', icon: 'running', unlocked: false },
    { id: '5', name: '完美周', description: '一周完成所有计划', icon: 'star', unlocked: false },
  ],
  nutritionLog: [],
  
  setUser: (user) => set({ user }),
  setCurrentWorkout: (workout) => set({ currentWorkout: workout }),
  updateDailyGoal: (goal) => set((state) => ({ 
    dailyGoal: { ...state.dailyGoal, ...goal } 
  })),
  addNutritionEntry: (entry) => set((state) => ({ 
    nutritionLog: [...state.nutritionLog, entry] 
  })),
  unlockAchievement: (id) => set((state) => ({
    achievements: state.achievements.map((a) => 
      a.id === id ? { ...a, unlocked: true, unlockedAt: new Date() } : a
    ),
  })),
}));
