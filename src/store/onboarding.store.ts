import { create } from 'zustand';

export type Sex = 'male' | 'female' | 'other';
export type Goal = 'lose_weight' | 'maintain' | 'gain_muscle' | 'improve_health' | 'boost_energy';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type Diet = 'none' | 'vegetarian' | 'vegan' | 'keto' | 'paleo' | 'gluten_free' | 'dairy_free';
export type HearAbout = 'instagram' | 'tiktok' | 'friend' | 'google' | 'youtube' | 'other';

export interface OnboardingData {
  sex: Sex | null;
  workoutsPerWeek: number;
  hearAbout: HearAbout | null;
  triedCalorieTracking: boolean | null;
  heightUnit: 'imperial' | 'metric';
  heightFt: number;
  heightIn: number;
  heightCm: number;
  weightUnit: 'lbs' | 'kg';
  weightValue: number;
  targetWeightValue: number;
  dateOfBirth: Date | null;
  hasTrainer: boolean | null;
  hasDietitian: boolean | null;
  goals: Goal[];
  diets: Diet[];
  accomplishBy: string; // weeks
  caloriesBurnedGoal: number;
  rolloverCalories: boolean;
  commitLevel: 'casual' | 'moderate' | 'serious';
  activityLevel: ActivityLevel;
  // computed
  dailyCalorieGoal: number;
  dailyProteinGoal: number;
  dailyCarbGoal: number;
  dailyFatGoal: number;
}

interface OnboardingStore {
  data: OnboardingData;
  set: (partial: Partial<OnboardingData>) => void;
  reset: () => void;
}

const defaults: OnboardingData = {
  sex: null,
  workoutsPerWeek: 3,
  hearAbout: null,
  triedCalorieTracking: null,
  heightUnit: 'imperial',
  heightFt: 5,
  heightIn: 7,
  heightCm: 170,
  weightUnit: 'lbs',
  weightValue: 160,
  targetWeightValue: 145,
  dateOfBirth: null,
  hasTrainer: null,
  hasDietitian: null,
  goals: [],
  diets: [],
  accomplishBy: '12',
  caloriesBurnedGoal: 300,
  rolloverCalories: false,
  commitLevel: 'moderate',
  activityLevel: 'moderate',
  dailyCalorieGoal: 1800,
  dailyProteinGoal: 140,
  dailyCarbGoal: 180,
  dailyFatGoal: 60,
};

export const useOnboardingStore = create<OnboardingStore>((set) => ({
  data: { ...defaults },
  set: (partial) => set((s) => ({ data: { ...s.data, ...partial } })),
  reset: () => set({ data: { ...defaults } }),
}));

// BMR + TDEE helpers
export function computeGoals(data: OnboardingData): Partial<OnboardingData> {
  const activityMultipliers: Record<ActivityLevel, number> = {
    sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9,
  };
  const age = data.dateOfBirth
    ? Math.floor((Date.now() - data.dateOfBirth.getTime()) / (365.25 * 24 * 3600 * 1000))
    : 28;
  const weightKg = data.weightUnit === 'kg' ? data.weightValue : data.weightValue * 0.453592;
  const heightCm = data.heightUnit === 'metric' ? data.heightCm : data.heightFt * 30.48 + data.heightIn * 2.54;
  const bmr = data.sex === 'female'
    ? 447.593 + 9.247 * weightKg + 3.098 * heightCm - 4.33 * age
    : 88.362 + 13.397 * weightKg + 4.799 * heightCm - 5.677 * age;
  const tdee = Math.round(bmr * activityMultipliers[data.activityLevel]);
  const deficit = data.goals.includes('lose_weight') ? 500 : data.goals.includes('gain_muscle') ? 300 : 0;
  const calories = Math.max(1200, tdee - deficit);
  return {
    dailyCalorieGoal: calories,
    dailyProteinGoal: Math.round(weightKg * 1.8),
    dailyCarbGoal: Math.round((calories * 0.4) / 4),
    dailyFatGoal: Math.round((calories * 0.3) / 9),
  };
}
