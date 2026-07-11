package com.example.cookingplanner.service;

import com.example.cookingplanner.dto.request.MealPlanRequest;
import com.example.cookingplanner.dto.response.MealPlanResponse;
import com.example.cookingplanner.exception.AiResponseParsingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import java.util.List;

import static org.assertj.core.api.Assertions.*;

/**
 * Unit tests for ResponseParserService.
 */
class ResponseParserServiceTest {

    private ResponseParserService parserService;
    private MealPlanRequest mockRequest;

    @BeforeEach
    void setUp() {
        ObjectMapper mapper = new ObjectMapper();
        mapper.registerModule(new JavaTimeModule());
        parserService = new ResponseParserService(mapper);

        mockRequest = MealPlanRequest.builder()
                .budget(50.0)
                .currency("USD")
                .numberOfPeople(2)
                .dietType("NONE")
                .country("US")
                .cuisinePreference("American")
                .cookingSkill("BEGINNER")
                .availableTimeMinutes(60)
                .spiceLevel("MILD")
                .build();
    }

    @Test
    @DisplayName("parse - valid JSON with breakfast is successful")
    void parse_validJson_success() {
        String json = """
                {
                  "breakfast": {
                    "name": "Oatmeal",
                    "description": "Healthy oatmeal",
                    "cuisine": "American",
                    "preparationTime": "5 minutes",
                    "cookingTime": "10 minutes",
                    "servings": 2,
                    "calories": 300,
                    "steps": ["Boil water", "Add oats"],
                    "estimatedCost": 2.0,
                    "difficulty": "Easy",
                    "ingredients": [],
                    "nutritionHighlights": ["High fiber"],
                    "tips": ["Add honey for sweetness"]
                  },
                  "groceryList": [],
                  "timeline": [],
                  "substitutions": [],
                  "healthySuggestions": ["Drink water"]
                }
                """;

        MealPlanResponse result = parserService.parse(json, mockRequest);

        assertThat(result).isNotNull();
        assertThat(result.breakfast()).isNotNull();
        assertThat(result.breakfast().name()).isEqualTo("Oatmeal");
    }

    @Test
    @DisplayName("parse - JSON wrapped in markdown code block is extracted")
    void parse_jsonInMarkdown_extracted() {
        String markdown = "```json\n{\"breakfast\":{\"name\":\"Oatmeal\"},\"groceryList\":[]}\n```";
        MealPlanResponse result = parserService.parse(markdown, mockRequest);
        assertThat(result).isNotNull();
    }

    @Test
    @DisplayName("parse - null response throws exception")
    void parse_nullResponse_throwsException() {
        assertThatThrownBy(() -> parserService.parse(null, mockRequest))
                .isInstanceOf(AiResponseParsingException.class)
                .hasMessageContaining("empty response");
    }

    @Test
    @DisplayName("parse - empty response throws exception")
    void parse_emptyResponse_throwsException() {
        assertThatThrownBy(() -> parserService.parse("   ", mockRequest))
                .isInstanceOf(AiResponseParsingException.class);
    }

    @Test
    @DisplayName("parse - invalid JSON throws exception")
    void parse_invalidJson_throwsException() {
        assertThatThrownBy(() -> parserService.parse("{ this is not json }", mockRequest))
                .isInstanceOf(AiResponseParsingException.class);
    }

    @Test
    @DisplayName("parse - missing meal fields throws exception")
    void parse_noMeals_throwsException() {
        String json = "{\"someOtherField\": \"value\"}";
        assertThatThrownBy(() -> parserService.parse(json, mockRequest))
                .isInstanceOf(AiResponseParsingException.class)
                .hasMessageContaining("missing meal data");
    }

    @Test
    @DisplayName("parse - budget analysis is enriched from request")
    void parse_budgetAnalysisEnriched() {
        String json = """
                {
                  "breakfast": {"name": "Toast"},
                  "budgetAnalysis": {
                    "totalEstimatedCost": 30.0,
                    "userBudget": 999.0,
                    "currency": "WRONG",
                    "isWithinBudget": false
                  }
                }
                """;

        MealPlanResponse result = parserService.parse(json, mockRequest);

        // Budget should be corrected to request values
        assertThat(result.budgetAnalysis().userBudget()).isEqualTo(50.0);
        assertThat(result.budgetAnalysis().currency()).isEqualTo("USD");
        assertThat(result.budgetAnalysis().isWithinBudget()).isTrue();
    }
}
