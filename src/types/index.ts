export interface User {
  id: string;
  name: string;
  avatar?: string;
  level: number;
  xp: number;
  xpToNext: number;
  rank: string;
}

export interface Workout {
  id: string;
  name: string;
  duration: number;
  calories: number;
  exercises: Exercise[];
  status: 'pending' | 'in_progress' | 'completed' | 'skipped';
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight?: number;
  duration?: number;
  icon: string;
  muscleGroup: string;
}

export interface WorkoutLog {
  id: string;
  workoutId: string;
  exerciseId: string;
  setNumber: number;
  weight: number;
  reps: number;
  completedAt: Date;
  rpe?: number;
  painAreas?: string[];
}

export interface NutritionEntry {
  id: string;
  type: 'protein' | 'veg' | 'carbs';
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  timestamp: Date;
}

export interface DailyGoal {
  steps: number;
  stepsTarget: number;
  calories: number;
  caloriesTarget: number;
  protein: number;
  proteinTarget: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

export type RPELevel = 1 | 2 | 3 | 4 | 5;

export type MuscleGroup = 
  | 'chest' 
  | 'back' 
  | 'shoulders' 
  | 'arms' 
  | 'abs' 
  | 'legs' 
  | 'glutes';

export type NavigationParamList = {
  '(tabs)': undefined;
  'index': undefined;
  'home': undefined;
  'prep': { workoutId: string };
  'workout': { workoutId: string };
  'post-review': { workoutId: string };
  'nutrition': undefined;
  'progress': undefined;
  'profile': undefined;
};
