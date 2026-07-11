package com.example.cookingplanner;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

/**
 * Main entry point for the AI Cooking To-Do List Planner application.
 */
@SpringBootApplication
@EnableAsync
public class CookingPlannerApplication {

    public static void main(String[] args) {
        SpringApplication.run(CookingPlannerApplication.class, args);
    }
}
