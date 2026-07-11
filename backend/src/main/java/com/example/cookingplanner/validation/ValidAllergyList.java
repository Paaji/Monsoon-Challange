package com.example.cookingplanner.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.*;

/**
 * Custom constraint for validating allergy lists.
 */
@Documented
@Constraint(validatedBy = AllergyListValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER})
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidAllergyList {
    String message() default "Invalid allergy list";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}
