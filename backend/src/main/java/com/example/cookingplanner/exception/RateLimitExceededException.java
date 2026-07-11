package com.example.cookingplanner.exception;

/**
 * Thrown when rate limit is exceeded for the meal plan API.
 */
public class RateLimitExceededException extends RuntimeException {

    public RateLimitExceededException(String message) {
        super(message);
    }
}
