package com.example.cookingplanner;

import com.example.cookingplanner.ai.GeminiClient;
import com.example.cookingplanner.dto.request.MealPlanRequest;
import com.example.cookingplanner.dto.response.*;
import com.example.cookingplanner.service.MealPlanService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Integration tests for the MealPlanController.
 */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class MealPlanControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private MealPlanService mealPlanService;

    @MockBean
    private GeminiClient geminiClient;

    private MealPlanRequest validRequest;
    private MealPlanResponse mockResponse;

    @BeforeEach
    void setUp() {
        validRequest = MealPlanRequest.builder()
                .name("Test User")
                .numberOfPeople(2)
                .budget(50.0)
                .currency("USD")
                .country("United States")
                .cuisinePreference("American")
                .cookingSkill("INTERMEDIATE")
                .availableTimeMinutes(60)
                .breakfastRequired(true)
                .lunchRequired(true)
                .dinnerRequired(true)
                .dietType("NONE")
                .spiceLevel("MEDIUM")
                .caloriesGoal(2000)
                .healthGoal("Balanced diet")
                .availableIngredients(List.of("rice", "eggs", "onions"))
                .allergies(List.of())
                .kitchenEquipment(List.of("stove", "oven"))
                .build();

        MealDto breakfast = MealDto.builder()
                .name("Scrambled Eggs")
                .description("Fluffy scrambled eggs with toast")
                .cuisine("American")
                .preparationTime("5 minutes")
                .cookingTime("10 minutes")
                .servings(2)
                .calories(350)
                .steps(List.of("Crack eggs", "Whisk", "Cook"))
                .estimatedCost(3.0)
                .ingredients(List.of(
                        IngredientDto.builder().name("eggs").quantity("4").unit("pieces").build()))
                .nutritionHighlights(List.of("High protein"))
                .difficulty("Easy")
                .tips(List.of("Don't overcook"))
                .build();

        mockResponse = MealPlanResponse.builder()
                .breakfast(breakfast)
                .groceryList(List.of(
                        GroceryCategory.builder()
                                .category("Protein")
                                .items(List.of(GroceryItem.builder()
                                        .name("Eggs")
                                        .quantity("1")
                                        .unit("dozen")
                                        .estimatedCost(3.0)
                                        .isAvailable(false)
                                        .build()))
                                .estimatedCost(3.0)
                                .build()))
                .budgetAnalysis(BudgetAnalysisDto.builder()
                        .totalEstimatedCost(30.0)
                        .userBudget(50.0)
                        .currency("USD")
                        .isWithinBudget(true)
                        .budgetDifference(20.0)
                        .affordabilityRating("Excellent")
                        .costSavingTips(List.of("Buy in bulk"))
                        .build())
                .timeline(List.of(
                        TimelineItemDto.builder()
                                .time("08:00")
                                .task("Prepare breakfast")
                                .duration("15 minutes")
                                .meal("Breakfast")
                                .type("Cook")
                                .priority("High")
                                .build()))
                .healthySuggestions(List.of("Drink plenty of water"))
                .build();

        when(mealPlanService.generateMealPlan(any())).thenReturn(mockResponse);
    }

    @Test
    @DisplayName("POST /api/v1/meal-plan - Valid request returns 200")
    void generateMealPlan_validRequest_returns200() throws Exception {
        mockMvc.perform(post("/api/v1/meal-plan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest)))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.breakfast.name").value("Scrambled Eggs"))
                .andExpect(jsonPath("$.budgetAnalysis.isWithinBudget").value(true));
    }

    @Test
    @DisplayName("POST /api/v1/meal-plan - Missing required fields returns 400")
    void generateMealPlan_missingRequiredFields_returns400() throws Exception {
        String invalidJson = """
                {
                  "name": "Test"
                }
                """;

        mockMvc.perform(post("/api/v1/meal-plan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidJson))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Validation Failed"))
                .andExpect(jsonPath("$.validationErrors").exists());
    }

    @Test
    @DisplayName("POST /api/v1/meal-plan - Invalid budget returns 400")
    void generateMealPlan_negativeBudget_returns400() throws Exception {
        MealPlanRequest invalidRequest = MealPlanRequest.builder()
                .name("Test")
                .numberOfPeople(2)
                .budget(-10.0)
                .currency("USD")
                .country("US")
                .cuisinePreference("American")
                .cookingSkill("BEGINNER")
                .availableTimeMinutes(60)
                .dietType("NONE")
                .spiceLevel("MILD")
                .build();

        mockMvc.perform(post("/api/v1/meal-plan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidRequest)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("POST /api/v1/meal-plan - Malformed JSON returns 400")
    void generateMealPlan_malformedJson_returns400() throws Exception {
        mockMvc.perform(post("/api/v1/meal-plan")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{ invalid json }"))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("GET /actuator/health - Returns 200")
    void actuatorHealth_returns200() throws Exception {
        mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders
                        .get("/actuator/health"))
                .andExpect(status().isOk());
    }
}
