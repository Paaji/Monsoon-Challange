package com.example.cookingplanner.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.*;

/**
 * Custom constraint for validating ingredient lists.
 */
@Documented
@Constraint(validatedBy = IngredientListValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER})
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidIngredientList {
    String message() default "Invalid ingredient list";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}
