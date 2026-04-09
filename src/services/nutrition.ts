import { supabase } from '../lib/supabase';
import { Tables } from '../lib/supabase';

export type NutritionEntry = Tables['nutrition_entries'];
export type DailyGoal = Tables['daily_goals'];

export const nutritionService = {
  // Add a nutrition entry
  async addNutritionEntry(entry: Omit<NutritionEntry, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('nutrition_entries')
      .insert(entry)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get nutrition entries for a specific date
  async getNutritionEntries(userId: string, date: string) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const { data, error } = await supabase
      .from('nutrition_entries')
      .select('*')
      .eq('user_id', userId)
      .gte('timestamp', startOfDay.toISOString())
      .lte('timestamp', endOfDay.toISOString())
      .order('timestamp', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Get today's nutrition summary
  async getTodayNutrition(userId: string) {
    const today = new Date().toISOString().split('T')[0];
    return this.getNutritionEntries(userId, today);
  },

  // Get nutrition stats for a date range
  async getNutritionStats(userId: string, days: number = 7) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const { data, error } = await supabase
      .from('nutrition_entries')
      .select('type, calories, protein, carbs, fat')
      .eq('user_id', userId)
      .gte('timestamp', startDate.toISOString());
    
    if (error) throw error;

    const stats = {
      totalCalories: data?.reduce((sum, entry) => sum + entry.calories, 0) || 0,
      totalProtein: data?.reduce((sum, entry) => sum + entry.protein, 0) || 0,
      totalCarbs: data?.reduce((sum, entry) => sum + entry.carbs, 0) || 0,
      totalFat: data?.reduce((sum, entry) => sum + entry.fat, 0) || 0,
      byType: {
        protein: data?.filter(e => e.type === 'protein').length || 0,
        veg: data?.filter(e => e.type === 'veg').length || 0,
        carbs: data?.filter(e => e.type === 'carbs').length || 0,
      },
    };

    return stats;
  },

  // Get or create daily goals
  async getDailyGoals(userId: string, date: string) {
    const { data, error } = await supabase
      .from('daily_goals')
      .select('*')
      .eq('user_id', userId)
      .eq('date', date)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    
    if (!data) {
      // Create default goals for the date
      const { data: newGoals, error: createError } = await supabase
        .from('daily_goals')
        .insert({
          user_id: userId,
          date: date,
          steps: 0,
          steps_target: 10000,
          calories: 0,
          calories_target: 500,
          protein: 0,
          protein_target: 120,
        })
        .select()
        .single();
      
      if (createError) throw createError;
      return newGoals;
    }
    
    return data;
  },

  // Update daily goals
  async updateDailyGoals(userId: string, date: string, updates: Partial<DailyGoal>) {
    const { data, error } = await supabase
      .from('daily_goals')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('user_id', userId)
      .eq('date', date)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update steps
  async updateSteps(userId: string, date: string, steps: number) {
    return this.updateDailyGoals(userId, date, { steps });
  },

  // Get weekly progress
  async getWeeklyProgress(userId: string) {
    const results = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const goals = await this.getDailyGoals(userId, dateStr);
      const entries = await this.getNutritionEntries(userId, dateStr);
      
      results.push({
        date: dateStr,
        dayOfWeek: date.toLocaleDateString('zh-CN', { weekday: 'short' }),
        steps: goals?.steps || 0,
        stepsTarget: goals?.steps_target || 10000,
        calories: entries?.reduce((sum, e) => sum + e.calories, 0) || 0,
        caloriesTarget: goals?.calories_target || 500,
        protein: entries?.reduce((sum, e) => sum + e.protein, 0) || 0,
        proteinTarget: goals?.protein_target || 120,
      });
    }
    
    return results;
  },
};
