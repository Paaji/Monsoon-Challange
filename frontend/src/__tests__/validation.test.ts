import { mealPlanSchema } from '@/utils/validation';

describe('mealPlanSchema', () => {
  const validData = {
    name: 'John',
    numberOfPeople: 2,
    budget: 50,
    currency: 'USD',
    country: 'India',
    cuisinePreference: 'Indian',
    cookingSkill: 'INTERMEDIATE' as const,
    availableTimeMinutes: 60,
    breakfastRequired: true,
    lunchRequired: true,
    dinnerRequired: false,
    dietType: 'VEGETARIAN' as const,
    spiceLevel: 'MEDIUM' as const,
    allergies: [],
    availableIngredients: [],
    kitchenEquipment: [],
  };

  it('validates a correct request', () => {
    const result = mealPlanSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('rejects negative budget', () => {
    const result = mealPlanSchema.safeParse({ ...validData, budget: -10 });
    expect(result.success).toBe(false);
  });

  it('rejects zero numberOfPeople', () => {
    const result = mealPlanSchema.safeParse({ ...validData, numberOfPeople: 0 });
    expect(result.success).toBe(false);
  });

  it('rejects invalid currency', () => {
    const result = mealPlanSchema.safeParse({ ...validData, currency: 'us' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid diet type', () => {
    const result = mealPlanSchema.safeParse({ ...validData, dietType: 'PIZZA' });
    expect(result.success).toBe(false);
  });

  it('rejects when no meals selected', () => {
    const result = mealPlanSchema.safeParse({
      ...validData,
      breakfastRequired: false,
      lunchRequired: false,
      dinnerRequired: false,
    });
    expect(result.success).toBe(false);
  });

  it('rejects name with invalid characters', () => {
    const result = mealPlanSchema.safeParse({ ...validData, name: 'John<script>' });
    expect(result.success).toBe(false);
  });

  it('accepts optional name as empty string', () => {
    const result = mealPlanSchema.safeParse({ ...validData, name: '' });
    expect(result.success).toBe(true);
  });

  it('accepts valid calorie goal', () => {
    const result = mealPlanSchema.safeParse({ ...validData, caloriesGoal: 2000 });
    expect(result.success).toBe(true);
  });

  it('rejects calorie goal below 500', () => {
    const result = mealPlanSchema.safeParse({ ...validData, caloriesGoal: 100 });
    expect(result.success).toBe(false);
  });
});
