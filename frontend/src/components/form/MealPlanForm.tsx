'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';
import { mealPlanSchema, MealPlanFormData } from '@/utils/validation';
import { MealPlanRequest } from '@/types';
import { BasicInfoStep } from './steps/BasicInfoStep';
import { MealPreferencesStep } from './steps/MealPreferencesStep';
import { DietaryStep } from './steps/DietaryStep';
import { IngredientsStep } from './steps/IngredientsStep';
import { FormProgressBar } from './FormProgressBar';

interface MealPlanFormProps {
  onSubmit: (request: MealPlanRequest) => Promise<void>;
}

const STEPS = [
  { id: 1, title: 'Basic Info', description: 'About you and your needs' },
  { id: 2, title: 'Meal Preferences', description: 'Cuisine, skills, timing' },
  { id: 3, title: 'Dietary Needs', description: 'Diet type and restrictions' },
  { id: 4, title: 'Ingredients', description: 'What you have and need' },
];

export function MealPlanForm({ onSubmit }: MealPlanFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    watch,
    setValue,
    getValues,
  } = useForm<MealPlanFormData>({
    resolver: zodResolver(mealPlanSchema),
    defaultValues: {
      numberOfPeople: 2,
      budget: 50,
      currency: 'USD',
      country: '',
      cuisinePreference: '',
      cookingSkill: 'INTERMEDIATE',
      availableTimeMinutes: 60,
      breakfastRequired: true,
      lunchRequired: true,
      dinnerRequired: true,
      dietType: 'NONE',
      spiceLevel: 'MEDIUM',
      availableIngredients: [],
      allergies: [],
      kitchenEquipment: [],
    },
  });

  const stepFields: Record<number, (keyof MealPlanFormData)[]> = {
    0: ['name', 'numberOfPeople', 'budget', 'currency', 'country'],
    1: ['cuisinePreference', 'cookingSkill', 'availableTimeMinutes', 'breakfastRequired', 'lunchRequired', 'dinnerRequired'],
    2: ['dietType', 'spiceLevel', 'allergies', 'caloriesGoal', 'healthGoal'],
    3: ['availableIngredients', 'kitchenEquipment'],
  };

  const handleNext = async () => {
    const fields = stepFields[currentStep];
    const isValid = await trigger(fields);
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = handleSubmit(async (data: MealPlanFormData) => {
    setIsSubmitting(true);
    try {
      const request: MealPlanRequest = {
        name: data.name || undefined,
        numberOfPeople: data.numberOfPeople,
        budget: data.budget,
        currency: data.currency,
        country: data.country,
        cuisinePreference: data.cuisinePreference,
        cookingSkill: data.cookingSkill,
        availableTimeMinutes: data.availableTimeMinutes,
        breakfastRequired: data.breakfastRequired,
        lunchRequired: data.lunchRequired,
        dinnerRequired: data.dinnerRequired,
        availableIngredients: data.availableIngredients?.filter(Boolean) || [],
        dietType: data.dietType,
        allergies: data.allergies?.filter(Boolean) || [],
        kitchenEquipment: data.kitchenEquipment?.filter(Boolean) || [],
        caloriesGoal: data.caloriesGoal || undefined,
        healthGoal: data.healthGoal || undefined,
        spiceLevel: data.spiceLevel,
      };
      await onSubmit(request);
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <div className="card animate-fade-in">
      {/* Progress */}
      <FormProgressBar currentStep={currentStep} steps={STEPS} />

      <form onSubmit={handleFormSubmit} noValidate>
        {/* Step Content */}
        <div className="mt-8">
          {currentStep === 0 && (
            <BasicInfoStep register={register} errors={errors} watch={watch} setValue={setValue} />
          )}
          {currentStep === 1 && (
            <MealPreferencesStep register={register} errors={errors} watch={watch} setValue={setValue} />
          )}
          {currentStep === 2 && (
            <DietaryStep register={register} errors={errors} watch={watch} setValue={setValue} />
          )}
          {currentStep === 3 && (
            <IngredientsStep register={register} errors={errors} watch={watch} setValue={setValue} />
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-surface-border">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
            id="form-back-button"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>

          {currentStep < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="btn-primary"
              id="form-next-button"
            >
              Next Step
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary text-lg"
              id="form-submit-button"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Meal Plan
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
