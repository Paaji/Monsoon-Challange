package com.example.cookingplanner.controller;

import com.example.cookingplanner.dto.request.MealPlanRequest;
import com.example.cookingplanner.dto.response.MealPlanResponse;
import com.example.cookingplanner.security.RateLimiterService;
import com.example.cookingplanner.service.MealPlanService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST controller for meal plan generation.
 * Handles input validation, rate limiting, and delegates to service layer.
 */
@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "Meal Plan API", description = "AI-powered meal plan generation endpoints")
public class MealPlanController {

    private final MealPlanService mealPlanService;
    private final RateLimiterService rateLimiterService;

    /**
     * Generates a complete, personalized meal plan using Google Gemini AI.
     */
    @PostMapping(
            value = "/meal-plan",
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    @Operation(
            summary = "Generate AI Meal Plan",
            description = "Generates a personalized meal plan including breakfast, lunch, dinner, grocery list, " +
                          "budget analysis, ingredient substitutions, and a cooking timeline using Google Gemini AI.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Meal plan generated successfully",
                    content = @Content(schema = @Schema(implementation = MealPlanResponse.class))),
            @ApiResponse(responseCode = "400", description = "Invalid request - validation failed"),
            @ApiResponse(responseCode = "422", description = "AI response could not be processed"),
            @ApiResponse(responseCode = "429", description = "Rate limit exceeded"),
            @ApiResponse(responseCode = "503", description = "AI service unavailable")
    })
    public ResponseEntity<MealPlanResponse> generateMealPlan(
            @Valid @RequestBody MealPlanRequest request,
            HttpServletRequest httpRequest) {

        // Check rate limit before processing
        rateLimiterService.checkLimit(httpRequest);

        log.info("Meal plan request received: people={}, diet={}, country={}",
                request.numberOfPeople(), request.dietType(), request.country());

        MealPlanResponse response = mealPlanService.generateMealPlan(request);

        return ResponseEntity.ok(response);
    }
}
