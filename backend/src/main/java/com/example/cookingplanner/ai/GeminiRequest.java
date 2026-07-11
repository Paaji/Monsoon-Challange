package com.example.cookingplanner.ai;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.extern.jackson.Jacksonized;

import java.util.List;

/**
 * Request body structure for the Gemini generateContent API.
 */
@Builder
@Jacksonized
public record GeminiRequest(

        @JsonProperty("contents")
        List<Content> contents,

        @JsonProperty("generationConfig")
        GenerationConfig generationConfig,

        @JsonProperty("safetySettings")
        List<SafetySetting> safetySettings
) {

    @Builder
    @Jacksonized
    public record Content(
            @JsonProperty("role") String role,
            @JsonProperty("parts") List<Part> parts
    ) {}

    @Builder
    @Jacksonized
    public record Part(
            @JsonProperty("text") String text
    ) {}

    @Builder
    @Jacksonized
    public record GenerationConfig(
            @JsonProperty("temperature") Double temperature,
            @JsonProperty("maxOutputTokens") Integer maxOutputTokens,
            @JsonProperty("responseMimeType") String responseMimeType
    ) {}

    @Builder
    @Jacksonized
    public record SafetySetting(
            @JsonProperty("category") String category,
            @JsonProperty("threshold") String threshold
    ) {}
}
