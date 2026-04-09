import { supabase } from '../lib/supabase';
import { Tables } from '../lib/supabase';

export type Workout = Tables['workouts'];
export type Exercise = Tables['exercises'];
export type WorkoutLog = Tables['workout_logs'];

export const workoutService = {
  // Get today's workout
  async getTodayWorkout(userId: string) {
    const today = new Date().toISOString().split('T')[0];
    
    const { data, error } = await supabase
      .from('workouts')
      .select(`
        *,
        exercises (*)
      `)
      .eq('user_id', userId)
      .eq('scheduled_date', today)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  // Get all workouts for a user
  async getWorkouts(userId: string, startDate?: string, endDate?: string) {
    let query = supabase
      .from('workouts')
      .select(`
        *,
        exercises (*)
      `)
      .eq('user_id', userId)
      .order('scheduled_date', { ascending: false });
    
    if (startDate) {
      query = query.gte('scheduled_date', startDate);
    }
    if (endDate) {
      query = query.lte('scheduled_date', endDate);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  // Create a new workout
  async createWorkout(workout: Omit<Workout, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('workouts')
      .insert(workout)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update workout status
  async updateWorkoutStatus(workoutId: string, status: Workout['status']) {
    const { data, error } = await supabase
      .from('workouts')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', workoutId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Add exercises to a workout
  async addExercises(exercises: Omit<Exercise, 'id' | 'created_at'>[]) {
    const { data, error } = await supabase
      .from('exercises')
      .insert(exercises)
      .select();
    
    if (error) throw error;
    return data;
  },

  // Log a completed set
  async logWorkoutSet(log: Omit<WorkoutLog, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('workout_logs')
      .insert(log)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get workout logs for a specific workout
  async getWorkoutLogs(workoutId: string) {
    const { data, error } = await supabase
      .from('workout_logs')
      .select('*')
      .eq('workout_id', workoutId)
      .order('completed_at', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Get workout statistics
  async getWorkoutStats(userId: string, days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    const { data, error } = await supabase
      .from('workouts')
      .select('duration, calories, status')
      .eq('user_id', userId)
      .eq('status', 'completed')
      .gte('scheduled_date', startDate.toISOString().split('T')[0]);
    
    if (error) throw error;
    
    const stats = {
      totalWorkouts: data?.length || 0,
      totalDuration: data?.reduce((sum, w) => sum + w.duration, 0) || 0,
      totalCalories: data?.reduce((sum, w) => sum + w.calories, 0) || 0,
    };
    
    return stats;
  },
};
