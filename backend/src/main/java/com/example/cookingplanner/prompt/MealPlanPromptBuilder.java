package com.example.cookingplanner.prompt;

import com.example.cookingplanner.dto.request.MealPlanRequest;
import com.example.cookingplanner.util.InputSanitizer;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Builds a secure, optimized prompt for Gemini API.
 *
 * Security measures:
 * - All user inputs are sanitized before insertion
 * - Prompt injection mitigations applied
 * - System instructions separated from user data
 * - JSON schema enforced in prompt
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class MealPlanPromptBuilder {

    private final InputSanitizer inputSanitizer;

    /**
     * Builds a complete, structured prompt from the user's meal planning request.
     *
     * @param request validated and trusted DTO
     * @return a prompt string ready to send to Gemini
     */
    public String buildPrompt(MealPlanRequest request) {
        log.debug("Building meal plan prompt for {} people", request.numberOfPeople());

        String sanitizedName = Optional.ofNullable(request.name())
                .map(inputSanitizer::sanitize)
                .orElse("the user");

        String mealsRequested = buildMealsRequestedSection(request);
        String dietSection = buildDietSection(request);
        String allergiesSection = buildAllergiesSection(request.allergies());
        String ingredientsSection = buildIngredientsSection(request.availableIngredients());
        String equipmentSection = buildEquipmentSection(request.kitchenEquipment());

        return """
                You are a professional chef and nutritionist. Generate a COMPLETE, PERSONALIZED meal plan in valid JSON format.
                
                IMPORTANT RULES:
                1. Return ONLY valid JSON - no markdown, no explanation, no code blocks
                2. All fields must be populated with real, actionable data
                3. Respect ALL dietary restrictions strictly
                4. Consider the country and cuisine preference for culturally appropriate suggestions
                5. Stay within the specified budget
                6. Fit all cooking within the available time
                7. Do NOT repeat ingredients unnecessarily in the grocery list - merge duplicates
                8. The timeline must be chronologically ordered starting from morning
                
                USER PROFILE:
                - Name: %s
                - Country: %s
                - Cuisine Preference: %s
                - Number of People: %d
                - Budget: %s %s
                - Available Time: %d minutes
                - Cooking Skill: %s
                - Diet Type: %s
                - Spice Level: %s
                - Calories Goal per person: %s
                - Health Goal: %s
                
                MEALS TO GENERATE:
                %s
                
                DIETARY RESTRICTIONS:
                %s
                
                ALLERGIES (MUST AVOID):
                %s
                
                AVAILABLE INGREDIENTS (Use these first before adding to grocery list):
                %s
                
                KITCHEN EQUIPMENT AVAILABLE:
                %s
                
                REQUIRED JSON STRUCTURE (Return exactly this structure):
                {
                  "breakfast": %s,
                  "lunch": %s,
                  "dinner": %s,
                  "groceryList": [
                    {
                      "category": "Vegetables|Fruits|Protein|Dairy|Grains|Spices|Frozen|Other",
                      "items": [
                        {
                          "name": "string",
                          "quantity": "string",
                          "unit": "string",
                          "estimatedCost": 0.00,
                          "isAvailable": false
                        }
                      ],
                      "estimatedCost": 0.00
                    }
                  ],
                  "substitutions": [
                    {
                      "originalIngredient": "string",
                      "alternatives": ["string"],
                      "reason": "string",
                      "dietCompatible": true,
                      "costSaving": "string"
                    }
                  ],
                  "budgetAnalysis": {
                    "totalEstimatedCost": 0.00,
                    "userBudget": %f,
                    "currency": "%s",
                    "isWithinBudget": true,
                    "budgetDifference": 0.00,
                    "breakdownByMeal": {
                      "breakfast": 0.00,
                      "lunch": 0.00,
                      "dinner": 0.00,
                      "groceries": 0.00
                    },
                    "costSavingTips": ["string"],
                    "affordabilityRating": "Excellent|Good|Fair|Poor"
                  },
                  "timeline": [
                    {
                      "time": "HH:MM",
                      "task": "string",
                      "duration": "X minutes",
                      "meal": "Breakfast|Lunch|Dinner|General",
                      "type": "Prep|Cook|Rest|Shopping",
                      "priority": "High|Medium|Low"
                    }
                  ],
                  "healthySuggestions": ["string"]
                }
                
                MEAL OBJECT STRUCTURE:
                {
                  "name": "string",
                  "description": "string",
                  "cuisine": "string",
                  "preparationTime": "X minutes",
                  "cookingTime": "X minutes",
                  "servings": %d,
                  "calories": 0,
                  "ingredients": [
                    {
                      "name": "string",
                      "quantity": "string",
                      "unit": "string",
                      "optional": false,
                      "category": "Vegetables|Fruits|Protein|Dairy|Grains|Spices|Other"
                    }
                  ],
                  "steps": ["string"],
                  "estimatedCost": 0.00,
                  "nutritionHighlights": ["string"],
                  "difficulty": "Easy|Medium|Hard",
                  "tips": ["string"]
                }
                
                Generate the JSON now. Remember: ONLY JSON, nothing else.
                """.formatted(
                sanitizedName,
                inputSanitizer.sanitize(request.country()),
                inputSanitizer.sanitize(request.cuisinePreference()),
                request.numberOfPeople(),
                request.budget(),
                inputSanitizer.sanitize(request.currency()),
                request.availableTimeMinutes(),
                request.cookingSkill(),
                request.dietType(),
                request.spiceLevel(),
                request.caloriesGoal() != null ? request.caloriesGoal() + " kcal" : "Not specified",
                request.healthGoal() != null ? inputSanitizer.sanitize(request.healthGoal()) : "General health",
                mealsRequested,
                dietSection,
                allergiesSection,
                ingredientsSection,
                equipmentSection,
                mealStructureOrNull(request.breakfastRequired()),
                mealStructureOrNull(request.lunchRequired()),
                mealStructureOrNull(request.dinnerRequired()),
                request.budget(),
                request.currency(),
                request.numberOfPeople()
        );
    }

    private String buildMealsRequestedSection(MealPlanRequest request) {
        StringBuilder sb = new StringBuilder();
        if (request.breakfastRequired()) sb.append("- Breakfast\n");
        if (request.lunchRequired()) sb.append("- Lunch\n");
        if (request.dinnerRequired()) sb.append("- Dinner\n");
        if (sb.isEmpty()) sb.append("- At least one meal\n");
        return sb.toString().trim();
    }

    private String buildDietSection(MealPlanRequest request) {
        return "- Diet Type: " + request.dietType() + "\n" +
               "- Spice Level: " + request.spiceLevel();
    }

    private String buildAllergiesSection(List<String> allergies) {
        if (allergies == null || allergies.isEmpty()) {
            return "None specified";
        }
        return allergies.stream()
                .map(inputSanitizer::sanitize)
                .map(a -> "- " + a)
                .collect(Collectors.joining("\n"));
    }

    private String buildIngredientsSection(List<String> ingredients) {
        if (ingredients == null || ingredients.isEmpty()) {
            return "None specified - generate full grocery list";
        }
        return ingredients.stream()
                .map(inputSanitizer::sanitize)
                .map(i -> "- " + i)
                .collect(Collectors.joining("\n"));
    }

    private String buildEquipmentSection(List<String> equipment) {
        if (equipment == null || equipment.isEmpty()) {
            return "Standard kitchen (stove, oven, basic utensils)";
        }
        return equipment.stream()
                .map(inputSanitizer::sanitize)
                .map(e -> "- " + e)
                .collect(Collectors.joining("\n"));
    }

    private String mealStructureOrNull(boolean required) {
        return required ? "{}" : "null";
    }
}
