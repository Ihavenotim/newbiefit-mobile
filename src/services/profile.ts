import { supabase } from '../lib/supabase';
import { Tables } from '../lib/supabase';

export type Profile = Tables['profiles'];
export type Achievement = Tables['achievements'];

export const profileService = {
  // Get user profile
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update user profile
  async updateProfile(userId: string, updates: Partial<Profile>) {
    const { data, error } = await supabase
      .from('profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update avatar
  async updateAvatar(userId: string, avatarUrl: string) {
    return this.updateProfile(userId, { avatar_url: avatarUrl });
  },

  // Add XP to user
  async addXP(userId: string, xp: number) {
    const profile = await this.getProfile(userId);
    const newXP = profile.xp + xp;
    let newLevel = profile.level;
    let newXPToNext = profile.xp_to_next;
    let newRank = profile.rank;

    // Check for level up
    if (newXP >= profile.xp_to_next) {
      newLevel += 1;
      newXPToNext = Math.floor(newXPToNext * 1.5);
      
      // Update rank based on level
      if (newLevel >= 10) newRank = '健身大师';
      else if (newLevel >= 7) newRank = '健身达人';
      else if (newLevel >= 5) newRank = '健身老手';
      else if (newLevel >= 3) newRank = '健身学徒';
    }

    const { data, error } = await supabase
      .from('profiles')
      .update({
        xp: newXP,
        level: newLevel,
        xp_to_next: newXPToNext,
        rank: newRank,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get user achievements
  async getAchievements(userId: string) {
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .eq('user_id', userId)
      .order('unlocked', { ascending: false })
      .order('created_at', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Unlock achievement
  async unlockAchievement(userId: string, achievementId: string) {
    const { data, error } = await supabase
      .from('achievements')
      .update({
        unlocked: true,
        unlocked_at: new Date().toISOString(),
      })
      .eq('user_id', userId)
      .eq('achievement_id', achievementId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get user stats (parallel queries to reduce tab open latency)
  async getUserStats(userId: string) {
    const [workoutsRes, nutritionRes, achievementsRes] = await Promise.all([
      supabase
        .from('workouts')
        .select('duration, calories, status')
        .eq('user_id', userId)
        .eq('status', 'completed'),
      supabase.from('nutrition_entries').select('calories').eq('user_id', userId),
      supabase.from('achievements').select('unlocked').eq('user_id', userId),
    ]);

    if (workoutsRes.error) throw workoutsRes.error;
    if (nutritionRes.error) throw nutritionRes.error;
    if (achievementsRes.error) throw achievementsRes.error;

    const workouts = workoutsRes.data;
    const nutrition = nutritionRes.data;
    const achievements = achievementsRes.data;

    const stats = {
      totalWorkouts: workouts?.length || 0,
      totalDuration: workouts?.reduce((sum, w) => sum + w.duration, 0) || 0,
      totalCalories: workouts?.reduce((sum, w) => sum + w.calories, 0) || 0,
      totalNutritionCalories: nutrition?.reduce((sum, n) => sum + n.calories, 0) || 0,
      achievementsUnlocked: achievements?.filter(a => a.unlocked).length || 0,
      totalAchievements: achievements?.length || 0,
    };

    return stats;
  },

  // Get weekly workout streak
  async getWorkoutStreak(userId: string) {
    const { data, error } = await supabase
      .from('workouts')
      .select('scheduled_date')
      .eq('user_id', userId)
      .eq('status', 'completed')
      .order('scheduled_date', { ascending: false });
    
    if (error) throw error;

    if (!data || data.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < data.length; i++) {
      const workoutDate = new Date(data[i].scheduled_date);
      workoutDate.setHours(0, 0, 0, 0);

      const diffDays = Math.floor((today.getTime() - workoutDate.getTime()) / (1000 * 60 * 60 * 24));

      if (diffDays === streak) {
        streak++;
      } else if (diffDays > streak) {
        break;
      }
    }

    return streak;
  },
};
