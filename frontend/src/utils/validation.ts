import { z } from 'zod';

const COOKING_SKILLS = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT'] as const;
const DIET_TYPES = ['NONE', 'VEGETARIAN', 'VEGAN', 'KETO', 'GLUTEN_FREE', 'HALAL', 'JAIN'] as const;
const SPICE_LEVELS = ['NONE', 'MILD', 'MEDIUM', 'HOT', 'EXTRA_HOT'] as const;

export const mealPlanSchema = z.object({
  name: z
    .string()
    .max(100, 'Name must be at most 100 characters')
    .regex(/^[a-zA-Z\s'-]*$/, 'Name contains invalid characters')
    .optional()
    .or(z.literal('')),

  numberOfPeople: z
    .number({ required_error: 'Number of people is required' })
    .int('Must be a whole number')
    .min(1, 'At least 1 person required')
    .max(20, 'Maximum 20 people'),

  budget: z
    .number({ required_error: 'Budget is required' })
    .min(1, 'Budget must be at least 1')
    .max(10000, 'Budget must be at most 10,000'),

  currency: z
    .string()
    .min(1, 'Currency is required')
    .max(3, 'Use 3-letter currency code')
    .regex(/^[A-Z]{3}$/, 'Must be a valid 3-letter ISO code (e.g. USD)'),

  country: z
    .string()
    .min(1, 'Country is required')
    .max(100, 'Country name too long')
    .regex(/^[a-zA-Z\s'-]+$/, 'Country name contains invalid characters'),

  cuisinePreference: z
    .string()
    .min(1, 'Cuisine preference is required')
    .max(100, 'Cuisine preference too long'),

  cookingSkill: z.enum(COOKING_SKILLS, {
    errorMap: () => ({ message: 'Please select a cooking skill level' }),
  }),

  availableTimeMinutes: z
    .number({ required_error: 'Available time is required' })
    .int('Must be a whole number')
    .min(15, 'Minimum 15 minutes required')
    .max(480, 'Maximum 8 hours (480 minutes)'),

  breakfastRequired: z.boolean().default(true),
  lunchRequired: z.boolean().default(true),
  dinnerRequired: z.boolean().default(true),

  availableIngredients: z
    .array(z.string().max(100, 'Each ingredient max 100 characters'))
    .max(50, 'Maximum 50 ingredients')
    .optional()
    .default([]),

  dietType: z.enum(DIET_TYPES, {
    errorMap: () => ({ message: 'Please select a diet type' }),
  }),

  allergies: z
    .array(z.string().max(100))
    .max(20, 'Maximum 20 allergies')
    .optional()
    .default([]),

  kitchenEquipment: z
    .array(z.string().max(100))
    .max(10, 'Maximum 10 equipment items')
    .optional()
    .default([]),

  caloriesGoal: z
    .number()
    .int('Must be a whole number')
    .min(500, 'Minimum 500 calories')
    .max(5000, 'Maximum 5000 calories')
    .optional()
    .or(z.undefined()),

  healthGoal: z
    .string()
    .max(200, 'Health goal max 200 characters')
    .regex(/^[a-zA-Z0-9\s.,'-]*$/, 'Health goal contains invalid characters')
    .optional()
    .or(z.literal('')),

  spiceLevel: z.enum(SPICE_LEVELS, {
    errorMap: () => ({ message: 'Please select a spice level' }),
  }),
}).refine(
  (data) => data.breakfastRequired || data.lunchRequired || data.dinnerRequired,
  {
    message: 'Please select at least one meal',
    path: ['breakfastRequired'],
  }
);

export type MealPlanFormData = z.infer<typeof mealPlanSchema>;
