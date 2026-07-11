package com.example.cookingplanner.service.impl;

import com.example.cookingplanner.ai.GeminiClient;
import com.example.cookingplanner.dto.request.MealPlanRequest;
import com.example.cookingplanner.dto.response.MealPlanResponse;
import com.example.cookingplanner.exception.AiResponseParsingException;
import com.example.cookingplanner.prompt.MealPlanPromptBuilder;
import com.example.cookingplanner.service.MealPlanService;
import com.example.cookingplanner.service.ResponseParserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

/**
 * Implementation of MealPlanService.
 * Orchestrates: prompt building → AI call → response parsing → validation.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class MealPlanServiceImpl implements MealPlanService {

    private final GeminiClient geminiClient;
    private final MealPlanPromptBuilder promptBuilder;
    private final ResponseParserService responseParserService;

    @Override
    public MealPlanResponse generateMealPlan(MealPlanRequest request) {
        log.info("Generating meal plan for {} people, budget={} {}, diet={}",
                request.numberOfPeople(), request.budget(), request.currency(), request.dietType());

        // 1. Build the optimized, secure prompt
        String prompt = promptBuilder.buildPrompt(request);

        // 2. Call Gemini AI
        String rawResponse = geminiClient.generateContent(prompt);

        // 3. Parse and validate the JSON response
        MealPlanResponse mealPlan = responseParserService.parse(rawResponse, request);

        log.info("Successfully generated meal plan. Meals: breakfast={}, lunch={}, dinner={}",
                mealPlan.breakfast() != null,
                mealPlan.lunch() != null,
                mealPlan.dinner() != null);

        return mealPlan;
    }
}
