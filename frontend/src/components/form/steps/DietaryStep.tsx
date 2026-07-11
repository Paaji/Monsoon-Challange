'use client';

import { UseFormRegister, FieldErrors, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import { MealPlanFormData } from '@/utils/validation';
import { DIET_TYPES, SPICE_LEVELS } from '@/types';
import { useState } from 'react';

interface StepProps {
  register: UseFormRegister<MealPlanFormData>;
  errors: FieldErrors<MealPlanFormData>;
  watch: UseFormWatch<MealPlanFormData>;
  setValue: UseFormSetValue<MealPlanFormData>;
}

const DIET_LABELS: Record<string, { emoji: string; desc: string }> = {
  NONE: { emoji: '🍽️', desc: 'No restrictions' },
  VEGETARIAN: { emoji: '🥬', desc: 'No meat or fish' },
  VEGAN: { emoji: '🌱', desc: 'No animal products' },
  KETO: { emoji: '🥑', desc: 'Low carb, high fat' },
  GLUTEN_FREE: { emoji: '🌾', desc: 'No gluten' },
  HALAL: { emoji: '☪️', desc: 'Halal certified' },
  JAIN: { emoji: '🕊️', desc: 'Jain diet' },
};

const SPICE_LABELS: Record<string, { emoji: string; color: string }> = {
  NONE: { emoji: '💧', color: 'text-blue-400' },
  MILD: { emoji: '🌶️', color: 'text-green-400' },
  MEDIUM: { emoji: '🌶️🌶️', color: 'text-yellow-400' },
  HOT: { emoji: '🌶️🌶️🌶️', color: 'text-orange-400' },
  EXTRA_HOT: { emoji: '🔥🔥', color: 'text-red-400' },
};

const COMMON_ALLERGIES = [
  'Nuts', 'Peanuts', 'Dairy', 'Eggs', 'Wheat', 'Gluten',
  'Soy', 'Fish', 'Shellfish', 'Sesame', 'Mustard', 'None',
];

export function DietaryStep({ register, errors, watch, setValue }: StepProps) {
  const dietType = watch('dietType');
  const spiceLevel = watch('spiceLevel');
  const allergies = watch('allergies') || [];
  const [customAllergy, setCustomAllergy] = useState('');

  const toggleAllergy = (allergy: string) => {
    if (allergy === 'None') {
      setValue('allergies', [], { shouldValidate: true });
      return;
    }
    const current = allergies || [];
    const updated = current.includes(allergy)
      ? current.filter((a) => a !== allergy)
      : [...current, allergy];
    setValue('allergies', updated, { shouldValidate: true });
  };

  const addCustomAllergy = () => {
    const trimmed = customAllergy.trim();
    if (trimmed && !allergies.includes(trimmed)) {
      setValue('allergies', [...allergies, trimmed], { shouldValidate: true });
      setCustomAllergy('');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-6">
        <h3 className="text-xl font-display font-bold text-white mb-1">Dietary Needs</h3>
        <p className="text-text-secondary text-sm">Tell us about your dietary restrictions and preferences</p>
      </div>

      {/* Diet Type */}
      <div>
        <label className="form-label">Diet Type <span className="text-red-400">*</span></label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {DIET_TYPES.map((diet) => {
            const meta = DIET_LABELS[diet];
            const isSelected = dietType === diet;
            return (
              <button
                key={diet}
                type="button"
                onClick={() => setValue('dietType', diet, { shouldValidate: true })}
                className={`
                  rounded-xl border p-3 text-left transition-all duration-200
                  ${isSelected
                    ? 'border-brand-500 bg-brand-500/20 text-white shadow-brand'
                    : 'border-surface-border bg-surface text-text-muted hover:border-brand-500/40 hover:text-white'
                  }
                `}
                id={`diet-${diet.toLowerCase()}`}
              >
                <div className="text-xl mb-1">{meta.emoji}</div>
                <p className="text-xs font-semibold">
                  {diet === 'GLUTEN_FREE' ? 'Gluten Free' : diet.charAt(0) + diet.slice(1).toLowerCase()}
                </p>
                <p className="text-xs opacity-60 mt-0.5">{meta.desc}</p>
              </button>
            );
          })}
        </div>
        {errors.dietType && <p className="form-error">⚠ {errors.dietType.message}</p>}
      </div>

      {/* Spice Level */}
      <div>
        <label className="form-label">Spice Level <span className="text-red-400">*</span></label>
        <div className="flex gap-2 flex-wrap">
          {SPICE_LEVELS.map((level) => {
            const meta = SPICE_LABELS[level];
            const isSelected = spiceLevel === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setValue('spiceLevel', level, { shouldValidate: true })}
                className={`
                  flex-1 min-w-[80px] rounded-xl border p-3 text-center transition-all duration-200
                  ${isSelected
                    ? 'border-brand-500 bg-brand-500/20 shadow-brand'
                    : 'border-surface-border bg-surface text-text-muted hover:border-brand-500/40'
                  }
                `}
                id={`spice-${level.toLowerCase()}`}
              >
                <div className="text-lg">{meta.emoji}</div>
                <p className={`text-xs font-medium mt-1 ${isSelected ? meta.color : ''}`}>
                  {level === 'EXTRA_HOT' ? 'Extra Hot' : level.charAt(0) + level.slice(1).toLowerCase()}
                </p>
              </button>
            );
          })}
        </div>
        {errors.spiceLevel && <p className="form-error">⚠ {errors.spiceLevel.message}</p>}
      </div>

      {/* Allergies */}
      <div>
        <label className="form-label">Allergies & Intolerances</label>
        <div className="flex flex-wrap gap-2 mb-3">
          {COMMON_ALLERGIES.map((allergy) => {
            const isSelected = allergies.includes(allergy);
            return (
              <button
                key={allergy}
                type="button"
                onClick={() => toggleAllergy(allergy)}
                className={`
                  px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200
                  ${isSelected
                    ? 'border-red-500 bg-red-500/20 text-red-300'
                    : 'border-surface-border bg-surface text-text-muted hover:border-red-500/40 hover:text-red-300'
                  }
                `}
                id={`allergy-${allergy.toLowerCase()}`}
              >
                {allergy}
              </button>
            );
          })}
        </div>
        {/* Custom allergy input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={customAllergy}
            onChange={(e) => setCustomAllergy(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomAllergy())}
            placeholder="Add custom allergy..."
            className="form-input flex-1"
            maxLength={100}
          />
          <button
            type="button"
            onClick={addCustomAllergy}
            className="btn-secondary px-4"
          >
            Add
          </button>
        </div>
        {allergies.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {allergies.map((a) => (
              <span
                key={a}
                className="badge badge-error cursor-pointer"
                onClick={() => toggleAllergy(a)}
                title="Click to remove"
              >
                ✕ {a}
              </span>
            ))}
          </div>
        )}
        {errors.allergies && <p className="form-error">⚠ {String(errors.allergies.message)}</p>}
      </div>

      {/* Calories Goal */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="form-label" htmlFor="caloriesGoal">
            🔥 Calorie Goal per Person <span className="text-text-muted text-xs">(optional)</span>
          </label>
          <input
            id="caloriesGoal"
            type="number"
            min={500}
            max={5000}
            step={50}
            placeholder="e.g. 2000 kcal"
            className={`form-input ${errors.caloriesGoal ? 'error' : ''}`}
            {...register('caloriesGoal', { valueAsNumber: true })}
          />
          {errors.caloriesGoal && <p className="form-error">⚠ {errors.caloriesGoal.message}</p>}
        </div>

        <div>
          <label className="form-label" htmlFor="healthGoal">
            💪 Health Goal <span className="text-text-muted text-xs">(optional)</span>
          </label>
          <input
            id="healthGoal"
            type="text"
            placeholder="e.g. Weight loss, muscle gain..."
            className={`form-input ${errors.healthGoal ? 'error' : ''}`}
            {...register('healthGoal')}
          />
          {errors.healthGoal && <p className="form-error">⚠ {errors.healthGoal.message}</p>}
        </div>
      </div>
    </div>
  );
}
