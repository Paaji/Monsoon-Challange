package com.example.cookingplanner.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.util.List;
import java.util.regex.Pattern;

/**
 * Validates ingredient list entries:
 * - Maximum 50 ingredients
 * - Each ingredient max 100 characters
 * - No script injection patterns
 */
public class IngredientListValidator implements ConstraintValidator<ValidIngredientList, List<String>> {

    private static final int MAX_ITEMS = 50;
    private static final int MAX_ITEM_LENGTH = 100;
    private static final Pattern SAFE_PATTERN = Pattern.compile("^[a-zA-Z0-9\\s,.'\\-()%]+$");
    private static final Pattern INJECTION_PATTERN = Pattern.compile(
            "(?i)(script|<|>|javascript|eval|exec|select|insert|drop|delete|update|union|--|;)",
            Pattern.CASE_INSENSITIVE);

    @Override
    public boolean isValid(List<String> ingredients, ConstraintValidatorContext context) {
        if (ingredients == null || ingredients.isEmpty()) {
            return true; // null/empty is acceptable
        }

        if (ingredients.size() > MAX_ITEMS) {
            buildConstraintViolation(context, "Ingredient list cannot exceed " + MAX_ITEMS + " items");
            return false;
        }

        for (String ingredient : ingredients) {
            if (ingredient == null || ingredient.isBlank()) {
                buildConstraintViolation(context, "Ingredient entries cannot be blank");
                return false;
            }
            if (ingredient.length() > MAX_ITEM_LENGTH) {
                buildConstraintViolation(context, "Each ingredient must be at most " + MAX_ITEM_LENGTH + " characters");
                return false;
            }
            if (!SAFE_PATTERN.matcher(ingredient).matches()) {
                buildConstraintViolation(context, "Ingredient '" + sanitizeForMessage(ingredient) + "' contains invalid characters");
                return false;
            }
            if (INJECTION_PATTERN.matcher(ingredient).find()) {
                buildConstraintViolation(context, "Ingredient contains disallowed content");
                return false;
            }
        }

        return true;
    }

    private void buildConstraintViolation(ConstraintValidatorContext context, String message) {
        context.disableDefaultConstraintViolation();
        context.buildConstraintViolationWithTemplate(message).addConstraintViolation();
    }

    private String sanitizeForMessage(String input) {
        return input.length() > 20 ? input.substring(0, 20) + "..." : input;
    }
}
