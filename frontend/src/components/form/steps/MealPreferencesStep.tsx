'use client';

import { UseFormRegister, FieldErrors, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import { MealPlanFormData } from '@/utils/validation';
import { COOKING_SKILLS } from '@/types';
import { ChefHat, Clock, Coffee, Sun, Moon } from 'lucide-react';

interface StepProps {
  register: UseFormRegister<MealPlanFormData>;
  errors: FieldErrors<MealPlanFormData>;
  watch: UseFormWatch<MealPlanFormData>;
  setValue: UseFormSetValue<MealPlanFormData>;
}

const CUISINES = [
  'Indian', 'Italian', 'Mexican', 'Chinese', 'Japanese', 'Thai',
  'Mediterranean', 'American', 'French', 'Middle Eastern', 'Korean',
  'Vietnamese', 'Greek', 'Spanish', 'Turkish', 'Lebanese', 'African',
  'British', 'German', 'Brazilian', 'Fusion', 'Any / Surprise me',
];

const SKILL_LABELS: Record<string, { emoji: string; desc: string }> = {
  BEGINNER: { emoji: '🌱', desc: 'Simple recipes, minimal techniques' },
  INTERMEDIATE: { emoji: '👨‍🍳', desc: 'Most recipes, moderate techniques' },
  ADVANCED: { emoji: '🔥', desc: 'Complex recipes, advanced techniques' },
  EXPERT: { emoji: '⭐', desc: 'Restaurant-level, all techniques' },
};

const TIME_PRESETS = [
  { label: '30 min', value: 30 },
  { label: '1 hr', value: 60 },
  { label: '1.5 hrs', value: 90 },
  { label: '2 hrs', value: 120 },
  { label: '3 hrs', value: 180 },
  { label: '4+ hrs', value: 240 },
];

export function MealPreferencesStep({ register, errors, watch, setValue }: StepProps) {
  const cookingSkill = watch('cookingSkill');
  const availableTimeMinutes = watch('availableTimeMinutes');
  const breakfastRequired = watch('breakfastRequired');
  const lunchRequired = watch('lunchRequired');
  const dinnerRequired = watch('dinnerRequired');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-6">
        <h3 className="text-xl font-display font-bold text-white mb-1">Meal Preferences</h3>
        <p className="text-text-secondary text-sm">Tell us your cuisine and cooking preferences</p>
      </div>

      {/* Meals to generate */}
      <div>
        <label className="form-label">Which meals do you need? <span className="text-red-400">*</span></label>
        <div className="grid grid-cols-3 gap-3">
          {[
            { key: 'breakfastRequired' as const, label: 'Breakfast', emoji: '☀️', icon: <Coffee className="w-5 h-5" /> },
            { key: 'lunchRequired' as const, label: 'Lunch', emoji: '🌤️', icon: <Sun className="w-5 h-5" /> },
            { key: 'dinnerRequired' as const, label: 'Dinner', emoji: '🌙', icon: <Moon className="w-5 h-5" /> },
          ].map(({ key, label, emoji }) => {
            const isSelected = watch(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => setValue(key, !isSelected, { shouldValidate: true })}
                className={`
                  rounded-xl border p-4 text-center transition-all duration-200 cursor-pointer
                  ${isSelected
                    ? 'border-brand-500 bg-brand-500/20 text-white shadow-brand'
                    : 'border-surface-border bg-surface text-text-muted hover:border-brand-500/40'
                  }
                `}
                id={`meal-${key}`}
              >
                <div className="text-2xl mb-1">{emoji}</div>
                <p className="text-sm font-semibold">{label}</p>
              </button>
            );
          })}
        </div>
        {errors.breakfastRequired && (
          <p className="form-error mt-2">⚠ {errors.breakfastRequired.message}</p>
        )}
      </div>

      {/* Cuisine */}
      <div>
        <label className="form-label" htmlFor="cuisinePreference">
          🍽️ Cuisine Preference <span className="text-red-400">*</span>
        </label>
        <select
          id="cuisinePreference"
          className={`form-input ${errors.cuisinePreference ? 'error' : ''}`}
          {...register('cuisinePreference')}
          defaultValue=""
        >
          <option value="" disabled style={{ background: '#1a1330' }}>Select cuisine...</option>
          {CUISINES.map((c) => (
            <option key={c} value={c} style={{ background: '#1a1330' }}>{c}</option>
          ))}
        </select>
        {errors.cuisinePreference && <p className="form-error">⚠ {errors.cuisinePreference.message}</p>}
      </div>

      {/* Cooking Skill */}
      <div>
        <label className="form-label">
          <ChefHat className="w-3.5 h-3.5 inline mr-1.5 opacity-70" />
          Cooking Skill Level <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-2 gap-3">
          {COOKING_SKILLS.map((skill) => {
            const meta = SKILL_LABELS[skill];
            const isSelected = cookingSkill === skill;
            return (
              <button
                key={skill}
                type="button"
                onClick={() => setValue('cookingSkill', skill, { shouldValidate: true })}
                className={`
                  rounded-xl border p-3 text-left transition-all duration-200
                  ${isSelected
                    ? 'border-brand-500 bg-brand-500/20 text-white shadow-brand'
                    : 'border-surface-border bg-surface text-text-muted hover:border-brand-500/40'
                  }
                `}
                id={`skill-${skill.toLowerCase()}`}
              >
                <p className="font-semibold text-sm mb-0.5">
                  {meta.emoji} {skill.charAt(0) + skill.slice(1).toLowerCase()}
                </p>
                <p className="text-xs opacity-70">{meta.desc}</p>
              </button>
            );
          })}
        </div>
        {errors.cookingSkill && <p className="form-error">⚠ {errors.cookingSkill.message}</p>}
      </div>

      {/* Available Time */}
      <div>
        <label className="form-label">
          <Clock className="w-3.5 h-3.5 inline mr-1.5 opacity-70" />
          Available Time Today <span className="text-red-400">*</span>
        </label>
        <div className="flex flex-wrap gap-2 mb-3">
          {TIME_PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => setValue('availableTimeMinutes', preset.value, { shouldValidate: true })}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border
                ${availableTimeMinutes === preset.value
                  ? 'bg-brand-500 border-brand-500 text-white shadow-brand'
                  : 'bg-surface border-surface-border text-text-muted hover:border-brand-500/50'
                }
              `}
              id={`time-${preset.value}`}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <input
          id="availableTimeMinutes"
          type="number"
          min={15}
          max={480}
          placeholder="Or enter custom minutes..."
          className={`form-input ${errors.availableTimeMinutes ? 'error' : ''}`}
          {...register('availableTimeMinutes', { valueAsNumber: true })}
        />
        {availableTimeMinutes && (
          <p className="text-xs text-text-muted mt-1">
            That's about {Math.floor(availableTimeMinutes / 60)}h {availableTimeMinutes % 60}m of cooking time
          </p>
        )}
        {errors.availableTimeMinutes && <p className="form-error">⚠ {errors.availableTimeMinutes.message}</p>}
      </div>
    </div>
  );
}
