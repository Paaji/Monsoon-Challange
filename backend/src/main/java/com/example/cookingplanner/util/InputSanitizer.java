package com.example.cookingplanner.util;

import org.springframework.stereotype.Component;

import java.util.regex.Pattern;

/**
 * Utility class to sanitize user inputs before including them in AI prompts.
 *
 * Defends against:
 * - Prompt injection attacks
 * - HTML/script injection
 * - Control character injection
 */
@Component
public class InputSanitizer {

    // Remove control characters, null bytes, and excessive whitespace
    private static final Pattern CONTROL_CHARS = Pattern.compile("[\\x00-\\x1F\\x7F]");

    // Detect common prompt injection patterns
    private static final Pattern PROMPT_INJECTION = Pattern.compile(
            "(?i)(ignore (previous|above|all) (instructions?|prompts?)|" +
            "you are now|new instructions?|system prompt|" +
            "forget (everything|all)|act as|pretend (you are|to be)|" +
            "jailbreak|DAN mode|developer mode|override)",
            Pattern.CASE_INSENSITIVE);

    // HTML entities to strip
    private static final Pattern HTML_TAGS = Pattern.compile("<[^>]*>");

    /**
     * Sanitizes a user-provided string for safe inclusion in prompts.
     * Does not reject input; normalizes it to be safe.
     *
     * @param input the raw user input
     * @return sanitized string safe for prompt inclusion
     */
    public String sanitize(String input) {
        if (input == null) {
            return "";
        }

        String sanitized = input;

        // Remove HTML tags
        sanitized = HTML_TAGS.matcher(sanitized).replaceAll("");

        // Remove control characters
        sanitized = CONTROL_CHARS.matcher(sanitized).replaceAll(" ");

        // Replace potential prompt injection with safe placeholder
        sanitized = PROMPT_INJECTION.matcher(sanitized).replaceAll("[FILTERED]");

        // Normalize whitespace
        sanitized = sanitized.strip().replaceAll("\\s+", " ");

        // Limit length as final safety measure
        if (sanitized.length() > 500) {
            sanitized = sanitized.substring(0, 500);
        }

        return sanitized;
    }

    /**
     * Returns true if the input contains suspicious prompt injection patterns.
     */
    public boolean containsInjection(String input) {
        if (input == null) return false;
        return PROMPT_INJECTION.matcher(input).find();
    }
}
