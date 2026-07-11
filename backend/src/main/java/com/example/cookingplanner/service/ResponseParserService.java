package com.example.cookingplanner.service;

import com.example.cookingplanner.dto.request.MealPlanRequest;
import com.example.cookingplanner.dto.response.BudgetAnalysisDto;
import com.example.cookingplanner.dto.response.MealPlanResponse;
import com.example.cookingplanner.exception.AiResponseParsingException;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Parses and validates raw JSON string from Gemini into typed DTOs.
 *
 * Never trusts AI output. Validates structure before mapping.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ResponseParserService {

    private final ObjectMapper objectMapper;

    // Pattern to extract JSON from potential markdown code blocks
    private static final Pattern JSON_EXTRACTOR = Pattern.compile(
            "```(?:json)?\\s*([\\s\\S]*?)```|^(\\{[\\s\\S]*\\})$",
            Pattern.MULTILINE);

    /**
     * Parses raw Gemini text response into a validated MealPlanResponse.
     *
     * @param rawResponse raw text from Gemini
     * @param request the original request for validation context
     * @return structured, validated meal plan
     */
    public MealPlanResponse parse(String rawResponse, MealPlanRequest request) {
        if (rawResponse == null || rawResponse.isBlank()) {
            throw new AiResponseParsingException("AI returned an empty response");
        }

        String cleanedJson = extractJson(rawResponse);

        // Validate it's parseable JSON
        JsonNode jsonNode = validateJsonStructure(cleanedJson);

        // Map to typed DTO
        MealPlanResponse response = mapToResponse(cleanedJson);

        // Post-process: ensure budget analysis reflects actual request
        response = enrichBudgetAnalysis(response, request);

        return response;
    }

    /**
     * Extracts clean JSON from potential markdown code blocks.
     */
    private String extractJson(String raw) {
        String trimmed = raw.strip();

        // If it already starts with { it's clean JSON
        if (trimmed.startsWith("{")) {
            return trimmed;
        }

        // Try to extract from markdown code block
        Matcher matcher = JSON_EXTRACTOR.matcher(trimmed);
        if (matcher.find()) {
            String extracted = matcher.group(1) != null ? matcher.group(1) : matcher.group(2);
            if (extracted != null && !extracted.isBlank()) {
                return extracted.strip();
            }
        }

        // Last resort: find first { to last }
        int start = trimmed.indexOf('{');
        int end = trimmed.lastIndexOf('}');
        if (start >= 0 && end > start) {
            return trimmed.substring(start, end + 1);
        }

        throw new AiResponseParsingException("Could not extract valid JSON from AI response");
    }

    /**
     * Validates the JSON is parseable and has expected top-level keys.
     */
    private JsonNode validateJsonStructure(String json) {
        try {
            JsonNode node = objectMapper.readTree(json);

            if (!node.isObject()) {
                throw new AiResponseParsingException("AI response is not a JSON object");
            }

            // At least one meal must be present
            boolean hasAnyMeal = node.has("breakfast") || node.has("lunch") || node.has("dinner");
            if (!hasAnyMeal) {
                throw new AiResponseParsingException("AI response missing meal data");
            }

            return node;
        } catch (JsonProcessingException e) {
            log.error("Failed to parse AI JSON response: {}", e.getMessage());
            throw new AiResponseParsingException("AI returned malformed JSON: " + e.getOriginalMessage());
        }
    }

    /**
     * Maps the validated JSON string into typed DTOs.
     */
    private MealPlanResponse mapToResponse(String json) {
        try {
            return objectMapper.readValue(json, MealPlanResponse.class);
        } catch (JsonProcessingException e) {
            log.error("Failed to map AI response to DTO: {}", e.getMessage());
            throw new AiResponseParsingException("Failed to map AI response to expected structure");
        }
    }

    /**
     * Ensures budget analysis has the correct user budget from the request
     * (in case Gemini returned a different value).
     */
    private MealPlanResponse enrichBudgetAnalysis(MealPlanResponse response, MealPlanRequest request) {
        if (response.budgetAnalysis() == null) {
            return response;
        }

        BudgetAnalysisDto corrected = BudgetAnalysisDto.builder()
                .totalEstimatedCost(response.budgetAnalysis().totalEstimatedCost())
                .userBudget(request.budget())
                .currency(request.currency())
                .isWithinBudget(response.budgetAnalysis().totalEstimatedCost() != null &&
                        response.budgetAnalysis().totalEstimatedCost() <= request.budget())
                .budgetDifference(response.budgetAnalysis().totalEstimatedCost() != null
                        ? request.budget() - response.budgetAnalysis().totalEstimatedCost()
                        : null)
                .breakdownByMeal(response.budgetAnalysis().breakdownByMeal())
                .costSavingTips(response.budgetAnalysis().costSavingTips())
                .affordabilityRating(response.budgetAnalysis().affordabilityRating())
                .build();

        return MealPlanResponse.builder()
                .breakfast(response.breakfast())
                .lunch(response.lunch())
                .dinner(response.dinner())
                .groceryList(response.groceryList())
                .substitutions(response.substitutions())
                .budgetAnalysis(corrected)
                .timeline(response.timeline())
                .healthySuggestions(response.healthySuggestions())
                .generatedFor(response.generatedFor())
                .build();
    }
}
