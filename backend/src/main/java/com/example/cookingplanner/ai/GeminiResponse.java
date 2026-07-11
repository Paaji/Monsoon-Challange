package com.example.cookingplanner.ai;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.extern.jackson.Jacksonized;

import java.util.List;

/**
 * Response structure from the Gemini generateContent API.
 */
@Builder
@Jacksonized
@JsonIgnoreProperties(ignoreUnknown = true)
public record GeminiResponse(

        @JsonProperty("candidates")
        List<Candidate> candidates,

        @JsonProperty("usageMetadata")
        UsageMetadata usageMetadata,

        @JsonProperty("modelVersion")
        String modelVersion
) {

    @Builder
    @Jacksonized
    @JsonIgnoreProperties(ignoreUnknown = true)
    public record Candidate(
            @JsonProperty("content") Content content,
            @JsonProperty("finishReason") String finishReason,
            @JsonProperty("safetyRatings") List<SafetyRating> safetyRatings
    ) {}

    @Builder
    @Jacksonized
    @JsonIgnoreProperties(ignoreUnknown = true)
    public record Content(
            @JsonProperty("role") String role,
            @JsonProperty("parts") List<Part> parts
    ) {}

    @Builder
    @Jacksonized
    @JsonIgnoreProperties(ignoreUnknown = true)
    public record Part(
            @JsonProperty("text") String text
    ) {}

    @Builder
    @Jacksonized
    @JsonIgnoreProperties(ignoreUnknown = true)
    public record SafetyRating(
            @JsonProperty("category") String category,
            @JsonProperty("probability") String probability,
            @JsonProperty("blocked") Boolean blocked
    ) {}

    @Builder
    @Jacksonized
    @JsonIgnoreProperties(ignoreUnknown = true)
    public record UsageMetadata(
            @JsonProperty("promptTokenCount") Integer promptTokenCount,
            @JsonProperty("candidatesTokenCount") Integer candidatesTokenCount,
            @JsonProperty("totalTokenCount") Integer totalTokenCount
    ) {}

    /**
     * Extracts the first text part from the first candidate.
     */
    public String extractText() {
        if (candidates == null || candidates.isEmpty()) {
            return null;
        }
        var candidate = candidates.getFirst();
        if (candidate.content() == null || candidate.content().parts() == null) {
            return null;
        }
        return candidate.content().parts().stream()
                .filter(p -> p.text() != null)
                .map(Part::text)
                .findFirst()
                .orElse(null);
    }
}
