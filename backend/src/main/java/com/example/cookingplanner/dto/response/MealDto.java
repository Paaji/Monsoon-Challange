package com.example.cookingplanner.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.extern.jackson.Jacksonized;

import java.util.List;

/**
 * Represents a single meal (breakfast, lunch, or dinner).
 */
@Builder
@Jacksonized
@JsonInclude(JsonInclude.Include.NON_NULL)
public record MealDto(

        @JsonProperty("name")
        String name,

        @JsonProperty("description")
        String description,

        @JsonProperty("cuisine")
        String cuisine,

        @JsonProperty("preparationTime")
        String preparationTime,

        @JsonProperty("cookingTime")
        String cookingTime,

        @JsonProperty("servings")
        Integer servings,

        @JsonProperty("calories")
        Integer calories,

        @JsonProperty("ingredients")
        List<IngredientDto> ingredients,

        @JsonProperty("steps")
        List<String> steps,

        @JsonProperty("estimatedCost")
        Double estimatedCost,

        @JsonProperty("nutritionHighlights")
        List<String> nutritionHighlights,

        @JsonProperty("difficulty")
        String difficulty,

        @JsonProperty("tips")
        List<String> tips
) {
}
