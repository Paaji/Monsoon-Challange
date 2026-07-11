'use client';

import { useState, useCallback } from 'react';
import { mealPlanApi } from '@/services/mealPlanApi';
import { MealPlanRequest, MealPlanResponse, ApiError, LoadingState } from '@/types';
import toast from 'react-hot-toast';

interface UseMealPlanReturn {
  mealPlan: MealPlanResponse | null;
  loadingState: LoadingState;
  error: ApiError | null;
  generateMealPlan: (request: MealPlanRequest) => Promise<void>;
  reset: () => void;
}

/**
 * Custom hook for meal plan generation state management.
 * Handles loading, error, and success states.
 */
export function useMealPlan(): UseMealPlanReturn {
  const [mealPlan, setMealPlan] = useState<MealPlanResponse | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [error, setError] = useState<ApiError | null>(null);

  const generateMealPlan = useCallback(async (request: MealPlanRequest) => {
    setLoadingState('loading');
    setError(null);
    setMealPlan(null);

    try {
      const toastId = toast.loading('🤖 Generating your personalized meal plan...', {
        duration: Infinity,
      });

      const response = await mealPlanApi.generateMealPlan(request);

      toast.dismiss(toastId);
      toast.success('✅ Meal plan generated successfully!', { duration: 4000 });

      setMealPlan(response);
      setLoadingState('success');
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError);
      setLoadingState('error');

      const errorMessage = apiError?.message || 'Failed to generate meal plan. Please try again.';
      toast.error(`❌ ${errorMessage}`, { duration: 5000 });
    }
  }, []);

  const reset = useCallback(() => {
    setMealPlan(null);
    setLoadingState('idle');
    setError(null);
  }, []);

  return { mealPlan, loadingState, error, generateMealPlan, reset };
}
