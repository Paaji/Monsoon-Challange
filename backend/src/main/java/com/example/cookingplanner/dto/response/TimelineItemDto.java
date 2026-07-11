package com.example.cookingplanner.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.extern.jackson.Jacksonized;

/**
 * Represents a single item in the cooking timeline / checklist.
 */
@Builder
@Jacksonized
@JsonInclude(JsonInclude.Include.NON_NULL)
public record TimelineItemDto(

        @JsonProperty("time")
        String time,

        @JsonProperty("task")
        String task,

        @JsonProperty("duration")
        String duration,

        @JsonProperty("meal")
        String meal,

        @JsonProperty("type")
        String type,

        @JsonProperty("priority")
        String priority
) {
}
