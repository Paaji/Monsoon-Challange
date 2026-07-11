// ==========================================
// Enums & Constants
// ==========================================

export const COOKING_SKILLS = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT'] as const;
export type CookingSkill = typeof COOKING_SKILLS[number];

export const DIET_TYPES = ['NONE', 'VEGETARIAN', 'VEGAN', 'KETO', 'GLUTEN_FREE', 'HALAL', 'JAIN'] as const;
export type DietType = typeof DIET_TYPES[number];

export const SPICE_LEVELS = ['NONE', 'MILD', 'MEDIUM', 'HOT', 'EXTRA_HOT'] as const;
export type SpiceLevel = typeof SPICE_LEVELS[number];

export const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'CAD', 'AUD', 'JPY', 'SGD', 'AED'] as const;
export type Currency = typeof CURRENCIES[number];

// ==========================================
// Request Types
// ==========================================

export interface MealPlanRequest {
  name?: string;
  numberOfPeople: number;
  budget: number;
  currency: string;
  country: string;
  cuisinePreference: string;
  cookingSkill: CookingSkill;
  availableTimeMinutes: number;
  breakfastRequired: boolean;
  lunchRequired: boolean;
  dinnerRequired: boolean;
  availableIngredients?: string[];
  dietType: DietType;
  allergies?: string[];
  kitchenEquipment?: string[];
  caloriesGoal?: number;
  healthGoal?: string;
  spiceLevel: SpiceLevel;
}

// ==========================================
// Response Types
// ==========================================

export interface Ingredient {
  name: string;
  quantity: string;
  unit: string;
  optional?: boolean;
  category?: string;
}

export interface Meal {
  name: string;
  description: string;
  cuisine: string;
  preparationTime: string;
  cookingTime: string;
  servings: number;
  calories: number;
  ingredients: Ingredient[];
  steps: string[];
  estimatedCost: number;
  nutritionHighlights: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tips: string[];
}

export interface GroceryItem {
  name: string;
  quantity: string;
  unit: string;
  estimatedCost: number;
  isAvailable: boolean;
}

export interface GroceryCategory {
  category: string;
  items: GroceryItem[];
  estimatedCost: number;
}

export interface Substitution {
  originalIngredient: string;
  alternatives: string[];
  reason: string;
  dietCompatible: boolean;
  costSaving: string;
}

export interface BudgetBreakdown {
  breakfast?: number;
  lunch?: number;
  dinner?: number;
  groceries?: number;
}

export interface BudgetAnalysis {
  totalEstimatedCost: number;
  userBudget: number;
  currency: string;
  isWithinBudget: boolean;
  budgetDifference: number;
  breakdownByMeal: BudgetBreakdown;
  costSavingTips: string[];
  affordabilityRating: 'Excellent' | 'Good' | 'Fair' | 'Poor';
}

export interface TimelineItem {
  time: string;
  task: string;
  duration: string;
  meal: string;
  type: 'Prep' | 'Cook' | 'Rest' | 'Shopping';
  priority: 'High' | 'Medium' | 'Low';
}

export interface MealPlanResponse {
  breakfast?: Meal;
  lunch?: Meal;
  dinner?: Meal;
  groceryList: GroceryCategory[];
  substitutions: Substitution[];
  budgetAnalysis: BudgetAnalysis;
  timeline: TimelineItem[];
  healthySuggestions: string[];
  generatedFor?: string;
}

// ==========================================
// API Error Types
// ==========================================

export interface ApiError {
  status: number;
  error: string;
  message: string;
  path: string;
  timestamp: string;
  validationErrors?: Record<string, string[]>;
}

// ==========================================
// UI State Types
// ==========================================

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface FormStep {
  id: number;
  title: string;
  description: string;
}
