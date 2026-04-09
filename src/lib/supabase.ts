import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

/** 服务端 logout 失败时 GoTrue 不会执行 _removeSession；直接删掉本地持久化键再 signOut 才能触发 SIGNED_OUT */
export async function clearSupabaseAuthStorage(): Promise<void> {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const toRemove = keys.filter((k) => k.startsWith('sb-') && k.includes('auth-token'));
    if (toRemove.length > 0) {
      await AsyncStorage.multiRemove(toRemove);
    }
  } catch (e) {
    console.warn('clearSupabaseAuthStorage failed', e);
  }
}

export type Tables = {
  profiles: {
    id: string;
    name: string;
    avatar_url: string | null;
    level: number;
    xp: number;
    xp_to_next: number;
    rank: string;
    created_at: string;
    updated_at: string;
  };
  workouts: {
    id: string;
    user_id: string;
    name: string;
    duration: number;
    calories: number;
    status: 'pending' | 'in_progress' | 'completed' | 'skipped';
    scheduled_date: string;
    created_at: string;
    updated_at: string;
  };
  exercises: {
    id: string;
    workout_id: string;
    name: string;
    sets: number;
    reps: number;
    weight: number | null;
    duration: number | null;
    icon: string;
    muscle_group: string;
    order_index: number;
    created_at: string;
  };
  workout_logs: {
    id: string;
    user_id: string;
    workout_id: string;
    exercise_id: string;
    set_number: number;
    weight: number;
    reps: number;
    completed_at: string;
    rpe: number | null;
    pain_areas: string[] | null;
    created_at: string;
  };
  nutrition_entries: {
    id: string;
    user_id: string;
    type: 'protein' | 'veg' | 'carbs';
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    timestamp: string;
    created_at: string;
  };
  daily_goals: {
    id: string;
    user_id: string;
    date: string;
    steps: number;
    steps_target: number;
    calories: number;
    calories_target: number;
    protein: number;
    protein_target: number;
    created_at: string;
    updated_at: string;
  };
  achievements: {
    id: string;
    user_id: string;
    achievement_id: string;
    name: string;
    description: string;
    icon: string;
    unlocked: boolean;
    unlocked_at: string | null;
    created_at: string;
  };
};
