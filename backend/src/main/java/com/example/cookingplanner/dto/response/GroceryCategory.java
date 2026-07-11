package com.example.cookingplanner.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.extern.jackson.Jacksonized;

import java.util.List;

/**
 * Represents a grocery category grouping similar items together.
 */
@Builder
@Jacksonized
@JsonInclude(JsonInclude.Include.NON_NULL)
public record GroceryCategory(

        @JsonProperty("category")
        String category,

        @JsonProperty("items")
        List<GroceryItem> items,

        @JsonProperty("estimatedCost")
        Double estimatedCost
) {
}
