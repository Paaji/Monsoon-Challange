package com.example.cookingplanner.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.extern.jackson.Jacksonized;

/**
 * Represents a single ingredient with quantity and unit.
 */
@Builder
@Jacksonized
@JsonInclude(JsonInclude.Include.NON_NULL)
public record IngredientDto(

        @JsonProperty("name")
        String name,

        @JsonProperty("quantity")
        String quantity,

        @JsonProperty("unit")
        String unit,

        @JsonProperty("optional")
        Boolean optional,

        @JsonProperty("category")
        String category
) {
}
