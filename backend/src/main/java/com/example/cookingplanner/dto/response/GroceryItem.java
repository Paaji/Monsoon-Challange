package com.example.cookingplanner.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.extern.jackson.Jacksonized;

/**
 * Represents a single grocery item with quantity and estimated cost.
 */
@Builder
@Jacksonized
@JsonInclude(JsonInclude.Include.NON_NULL)
public record GroceryItem(

        @JsonProperty("name")
        String name,

        @JsonProperty("quantity")
        String quantity,

        @JsonProperty("unit")
        String unit,

        @JsonProperty("estimatedCost")
        Double estimatedCost,

        @JsonProperty("isAvailable")
        Boolean isAvailable
) {
}
