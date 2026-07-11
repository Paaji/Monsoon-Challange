package com.example.cookingplanner.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.extern.jackson.Jacksonized;

import java.util.List;

/**
 * Budget analysis comparing estimated cost against user's budget.
 */
@Builder
@Jacksonized
@JsonInclude(JsonInclude.Include.NON_NULL)
public record BudgetAnalysisDto(

        @JsonProperty("totalEstimatedCost")
        Double totalEstimatedCost,

        @JsonProperty("userBudget")
        Double userBudget,

        @JsonProperty("currency")
        String currency,

        @JsonProperty("isWithinBudget")
        Boolean isWithinBudget,

        @JsonProperty("budgetDifference")
        Double budgetDifference,

        @JsonProperty("breakdownByMeal")
        BreakdownByMeal breakdownByMeal,

        @JsonProperty("costSavingTips")
        List<String> costSavingTips,

        @JsonProperty("affordabilityRating")
        String affordabilityRating
) {

    @Builder
    @Jacksonized
    @JsonInclude(JsonInclude.Include.NON_NULL)
    public record BreakdownByMeal(
            @JsonProperty("breakfast") Double breakfast,
            @JsonProperty("lunch") Double lunch,
            @JsonProperty("dinner") Double dinner,
            @JsonProperty("groceries") Double groceries
    ) {
    }
}
