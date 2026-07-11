package com.example.cookingplanner.service;

import com.example.cookingplanner.dto.request.MealPlanRequest;
import com.example.cookingplanner.dto.response.MealPlanResponse;

/**
 * Service interface for meal plan generation.
 * Defines the contract for AI-powered meal planning.
 */
public interface MealPlanService {

    /**
     * Generates a complete meal plan based on user preferences.
     *
     * @param request validated meal planning request
     * @return structured meal plan response
     */
    MealPlanResponse generateMealPlan(MealPlanRequest request);
}
