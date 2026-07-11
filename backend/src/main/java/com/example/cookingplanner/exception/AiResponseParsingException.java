package com.example.cookingplanner.exception;

/**
 * Thrown when the AI response cannot be parsed into the expected JSON structure.
 */
public class AiResponseParsingException extends RuntimeException {

    public AiResponseParsingException(String message) {
        super(message);
    }

    public AiResponseParsingException(String message, Throwable cause) {
        super(message, cause);
    }
}
