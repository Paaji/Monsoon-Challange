package com.example.cookingplanner.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.util.List;
import java.util.Set;
import java.util.regex.Pattern;

/**
 * Validates that allergies are from a known safe set or plain text descriptions
 * without injection risk.
 */
public class AllergyListValidator implements ConstraintValidator<ValidAllergyList, List<String>> {

    private static final int MAX_ITEMS = 20;
    private static final int MAX_ITEM_LENGTH = 100;
    private static final Pattern SAFE_PATTERN = Pattern.compile("^[a-zA-Z0-9\\s,.'\\-()]+$");

    private static final Set<String> COMMON_ALLERGIES = Set.of(
            "NUTS", "PEANUTS", "TREE_NUTS", "MILK", "DAIRY", "EGGS", "WHEAT", "GLUTEN",
            "SOY", "FISH", "SHELLFISH", "SESAME", "MUSTARD", "CELERY", "LUPIN",
            "MOLLUSCS", "SULPHITES", "SULPHUR_DIOXIDE", "NONE"
    );

    @Override
    public boolean isValid(List<String> allergies, ConstraintValidatorContext context) {
        if (allergies == null || allergies.isEmpty()) {
            return true;
        }

        if (allergies.size() > MAX_ITEMS) {
            buildViolation(context, "Cannot specify more than " + MAX_ITEMS + " allergies");
            return false;
        }

        for (String allergy : allergies) {
            if (allergy == null || allergy.isBlank()) {
                buildViolation(context, "Allergy entries cannot be blank");
                return false;
            }
            if (allergy.length() > MAX_ITEM_LENGTH) {
                buildViolation(context, "Each allergy entry must be at most " + MAX_ITEM_LENGTH + " characters");
                return false;
            }
            if (!SAFE_PATTERN.matcher(allergy).matches()) {
                buildViolation(context, "Allergy entry contains invalid characters");
                return false;
            }
        }

        return true;
    }

    private void buildViolation(ConstraintValidatorContext context, String message) {
        context.disableDefaultConstraintViolation();
        context.buildConstraintViolationWithTemplate(message).addConstraintViolation();
    }
}
