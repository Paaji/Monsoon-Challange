package com.example.cookingplanner.exception;

/**
 * Thrown when the Gemini AI service returns an error or is unavailable.
 */
public class AiServiceException extends RuntimeException {

    public AiServiceException(String message) {
        super(message);
    }

    public AiServiceException(String message, Throwable cause) {
        super(message, cause);
    }
}
