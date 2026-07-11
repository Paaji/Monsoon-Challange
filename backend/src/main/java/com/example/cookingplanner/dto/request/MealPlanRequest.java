package com.example.cookingplanner.dto.request;

import com.example.cookingplanner.validation.ValidAllergyList;
import com.example.cookingplanner.validation.ValidIngredientList;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.*;
import lombok.Builder;
import lombok.extern.jackson.Jacksonized;

import java.util.List;

/**
 * Request DTO for meal plan generation.
 * All user inputs are validated before reaching the service layer.
 */
@Builder
@Jacksonized
public record MealPlanRequest(

        @Size(max = 100, message = "Name must be at most 100 characters")
        @Pattern(regexp = "^[a-zA-Z\\s'-]*$", message = "Name contains invalid characters")
        String name,

        @NotNull(message = "Number of people is required")
        @Min(value = 1, message = "At least 1 person required")
        @Max(value = 20, message = "Maximum 20 people allowed")
        @JsonProperty("numberOfPeople")
        Integer numberOfPeople,

        @NotNull(message = "Budget is required")
        @DecimalMin(value = "1.0", message = "Budget must be at least 1")
        @DecimalMax(value = "10000.0", message = "Budget must be at most 10000")
        Double budget,

        @NotBlank(message = "Currency is required")
        @Size(max = 3, message = "Currency code must be 3 characters")
        @Pattern(regexp = "^[A-Z]{3}$", message = "Currency must be a valid 3-letter ISO code (e.g. USD)")
        String currency,

        @NotBlank(message = "Country is required")
        @Size(max = 100, message = "Country name too long")
        @Pattern(regexp = "^[a-zA-Z\\s'-]+$", message = "Country name contains invalid characters")
        String country,

        @NotBlank(message = "Cuisine preference is required")
        @Size(max = 100, message = "Cuisine preference too long")
        @Pattern(regexp = "^[a-zA-Z\\s,'-]+$", message = "Cuisine contains invalid characters")
        String cuisinePreference,

        @NotBlank(message = "Cooking skill is required")
        @Pattern(regexp = "^(BEGINNER|INTERMEDIATE|ADVANCED|EXPERT)$",
                message = "Skill must be BEGINNER, INTERMEDIATE, ADVANCED, or EXPERT")
        String cookingSkill,

        @NotNull(message = "Available time is required")
        @Min(value = 15, message = "Minimum 15 minutes required")
        @Max(value = 480, message = "Maximum 480 minutes (8 hours) allowed")
        @JsonProperty("availableTimeMinutes")
        Integer availableTimeMinutes,

        @JsonProperty("breakfastRequired")
        boolean breakfastRequired,

        @JsonProperty("lunchRequired")
        boolean lunchRequired,

        @JsonProperty("dinnerRequired")
        boolean dinnerRequired,

        @ValidIngredientList
        @JsonProperty("availableIngredients")
        List<String> availableIngredients,

        @NotBlank(message = "Diet type is required")
        @Pattern(regexp = "^(NONE|VEGETARIAN|VEGAN|KETO|GLUTEN_FREE|HALAL|JAIN)$",
                message = "Invalid diet type")
        String dietType,

        @ValidAllergyList
        List<String> allergies,

        @Size(max = 10, message = "Maximum 10 kitchen equipment items")
        @JsonProperty("kitchenEquipment")
        List<String> kitchenEquipment,

        @Min(value = 500, message = "Minimum calorie goal is 500")
        @Max(value = 5000, message = "Maximum calorie goal is 5000")
        @JsonProperty("caloriesGoal")
        Integer caloriesGoal,

        @Size(max = 200, message = "Health goal must be at most 200 characters")
        @Pattern(regexp = "^[a-zA-Z0-9\\s.,'-]*$", message = "Health goal contains invalid characters")
        @JsonProperty("healthGoal")
        String healthGoal,

        @NotBlank(message = "Spice level is required")
        @Pattern(regexp = "^(NONE|MILD|MEDIUM|HOT|EXTRA_HOT)$",
                message = "Spice level must be NONE, MILD, MEDIUM, HOT, or EXTRA_HOT")
        String spiceLevel
) {
}
