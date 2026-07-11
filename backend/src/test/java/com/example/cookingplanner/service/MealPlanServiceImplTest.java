package com.example.cookingplanner.service;

import com.example.cookingplanner.ai.GeminiClient;
import com.example.cookingplanner.dto.request.MealPlanRequest;
import com.example.cookingplanner.dto.response.MealPlanResponse;
import com.example.cookingplanner.exception.AiServiceException;
import com.example.cookingplanner.prompt.MealPlanPromptBuilder;
import com.example.cookingplanner.service.impl.MealPlanServiceImpl;
import com.example.cookingplanner.util.InputSanitizer;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

/**
 * Unit tests for MealPlanServiceImpl.
 */
@ExtendWith(MockitoExtension.class)
class MealPlanServiceImplTest {

    @Mock
    private GeminiClient geminiClient;

    @Spy
    private MealPlanPromptBuilder promptBuilder = new MealPlanPromptBuilder(new InputSanitizer());

    @Mock
    private ResponseParserService responseParserService;

    @InjectMocks
    private MealPlanServiceImpl mealPlanService;

    private MealPlanRequest validRequest;

    @BeforeEach
    void setUp() {
        validRequest = MealPlanRequest.builder()
                .name("John")
                .numberOfPeople(2)
                .budget(40.0)
                .currency("USD")
                .country("India")
                .cuisinePreference("Indian")
                .cookingSkill("INTERMEDIATE")
                .availableTimeMinutes(90)
                .breakfastRequired(true)
                .lunchRequired(true)
                .dinnerRequired(false)
                .dietType("VEGETARIAN")
                .spiceLevel("MEDIUM")
                .caloriesGoal(1800)
                .healthGoal("Weight loss")
                .availableIngredients(List.of("lentils", "rice", "tomatoes"))
                .allergies(List.of("NUTS"))
                .kitchenEquipment(List.of("stove", "pressure cooker"))
                .build();
    }

    @Test
    @DisplayName("generateMealPlan - calls Gemini and parses response")
    void generateMealPlan_success() {
        String fakeJson = "{\"breakfast\":{\"name\":\"Upma\"},\"groceryList\":[],\"timeline\":[]}";
        MealPlanResponse expected = MealPlanResponse.builder().build();

        when(geminiClient.generateContent(anyString())).thenReturn(fakeJson);
        when(responseParserService.parse(anyString(), any())).thenReturn(expected);

        MealPlanResponse result = mealPlanService.generateMealPlan(validRequest);

        assertThat(result).isNotNull();
        verify(geminiClient, times(1)).generateContent(anyString());
        verify(responseParserService, times(1)).parse(anyString(), any());
    }

    @Test
    @DisplayName("generateMealPlan - propagates AiServiceException")
    void generateMealPlan_aiServiceFails_throwsException() {
        when(geminiClient.generateContent(anyString()))
                .thenThrow(new AiServiceException("Gemini unavailable"));

        assertThatThrownBy(() -> mealPlanService.generateMealPlan(validRequest))
                .isInstanceOf(AiServiceException.class)
                .hasMessageContaining("Gemini unavailable");

        verify(responseParserService, never()).parse(anyString(), any());
    }

    @Test
    @DisplayName("generateMealPlan - prompt builder is called")
    void generateMealPlan_buildsPromptFromRequest() {
        when(geminiClient.generateContent(anyString())).thenReturn("{}");
        when(responseParserService.parse(anyString(), any())).thenReturn(MealPlanResponse.builder().build());

        mealPlanService.generateMealPlan(validRequest);

        verify(promptBuilder, times(1)).buildPrompt(validRequest);
    }
}
