import apiClient from './apiClient';
import { MealPlanRequest, MealPlanResponse } from '@/types';

/**
 * Meal plan API service.
 * Typed wrappers around the backend REST endpoints.
 */
export const mealPlanApi = {
  /**
   * Generates a personalized meal plan using Gemini AI.
   */
  generateMealPlan: async (request: MealPlanRequest): Promise<MealPlanResponse> => {
    const response = await apiClient.post<MealPlanResponse>('/api/v1/meal-plan', request);
    return response.data;
  },
};
