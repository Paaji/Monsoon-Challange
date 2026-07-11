package com.example.cookingplanner.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.extern.jackson.Jacksonized;

import java.util.List;

/**
 * Top-level meal plan response DTO returned to the frontend.
 */
@Builder
@Jacksonized
@JsonInclude(JsonInclude.Include.NON_NULL)
public record MealPlanResponse(

        @JsonProperty("breakfast")
        MealDto breakfast,

        @JsonProperty("lunch")
        MealDto lunch,

        @JsonProperty("dinner")
        MealDto dinner,

        @JsonProperty("groceryList")
        List<GroceryCategory> groceryList,

        @JsonProperty("substitutions")
        List<SubstitutionDto> substitutions,

        @JsonProperty("budgetAnalysis")
        BudgetAnalysisDto budgetAnalysis,

        @JsonProperty("timeline")
        List<TimelineItemDto> timeline,

        @JsonProperty("healthySuggestions")
        List<String> healthySuggestions,

        @JsonProperty("generatedFor")
        String generatedFor
) {
}
