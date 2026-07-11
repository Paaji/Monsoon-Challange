package com.example.cookingplanner.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.extern.jackson.Jacksonized;

import java.util.List;

/**
 * Represents an ingredient substitution suggestion.
 */
@Builder
@Jacksonized
@JsonInclude(JsonInclude.Include.NON_NULL)
public record SubstitutionDto(

        @JsonProperty("originalIngredient")
        String originalIngredient,

        @JsonProperty("alternatives")
        List<String> alternatives,

        @JsonProperty("reason")
        String reason,

        @JsonProperty("dietCompatible")
        Boolean dietCompatible,

        @JsonProperty("costSaving")
        String costSaving
) {
}
