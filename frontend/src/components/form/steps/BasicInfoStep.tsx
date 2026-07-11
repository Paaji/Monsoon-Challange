'use client';

import { UseFormRegister, FieldErrors, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import { MealPlanFormData } from '@/utils/validation';
import { CURRENCIES } from '@/types';
import { User, Users, DollarSign, Globe, MapPin } from 'lucide-react';

interface StepProps {
  register: UseFormRegister<MealPlanFormData>;
  errors: FieldErrors<MealPlanFormData>;
  watch: UseFormWatch<MealPlanFormData>;
  setValue: UseFormSetValue<MealPlanFormData>;
}

const COUNTRIES = [
  'India', 'United States', 'United Kingdom', 'Canada', 'Australia',
  'Germany', 'France', 'Italy', 'Spain', 'Japan', 'China', 'South Korea',
  'Mexico', 'Brazil', 'Argentina', 'Thailand', 'Vietnam', 'Singapore',
  'Malaysia', 'Indonesia', 'Pakistan', 'Bangladesh', 'Sri Lanka',
  'UAE', 'Saudi Arabia', 'Egypt', 'Nigeria', 'South Africa', 'Turkey',
  'Greece', 'Portugal', 'Netherlands', 'Belgium', 'Sweden', 'Norway',
  'Denmark', 'Finland', 'Poland', 'Russia', 'New Zealand', 'Philippines',
];

export function BasicInfoStep({ register, errors, watch, setValue }: StepProps) {
  const numberOfPeople = watch('numberOfPeople');
  const budget = watch('budget');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-6">
        <h3 className="text-xl font-display font-bold text-white mb-1">Tell us about yourself</h3>
        <p className="text-text-secondary text-sm">Basic information to personalize your meal plan</p>
      </div>

      {/* Name */}
      <div>
        <label className="form-label" htmlFor="name">
          <User className="w-3.5 h-3.5 inline mr-1.5 opacity-70" />
          Your Name <span className="text-text-muted text-xs">(optional)</span>
        </label>
        <input
          id="name"
          type="text"
          autoComplete="given-name"
          placeholder="e.g. Priya, John..."
          className={`form-input ${errors.name ? 'error' : ''}`}
          {...register('name')}
        />
        {errors.name && <p className="form-error">⚠ {errors.name.message}</p>}
      </div>

      {/* Number of people */}
      <div>
        <label className="form-label" htmlFor="numberOfPeople">
          <Users className="w-3.5 h-3.5 inline mr-1.5 opacity-70" />
          Number of People <span className="text-red-400">*</span>
        </label>
        {/* Quick select */}
        <div className="flex gap-2 mb-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setValue('numberOfPeople', n, { shouldValidate: true })}
              className={`
                flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200 border
                ${numberOfPeople === n
                  ? 'bg-brand-500 border-brand-500 text-white shadow-brand'
                  : 'bg-surface border-surface-border text-text-muted hover:border-brand-500/50 hover:text-white'
                }
              `}
              id={`people-${n}`}
            >
              {n}
            </button>
          ))}
        </div>
        <input
          id="numberOfPeople"
          type="number"
          min={1}
          max={20}
          placeholder="Or type a number..."
          className={`form-input ${errors.numberOfPeople ? 'error' : ''}`}
          {...register('numberOfPeople', { valueAsNumber: true })}
        />
        {errors.numberOfPeople && <p className="form-error">⚠ {errors.numberOfPeople.message}</p>}
      </div>

      {/* Budget & Currency */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label className="form-label" htmlFor="budget">
            <DollarSign className="w-3.5 h-3.5 inline mr-1.5 opacity-70" />
            Daily Budget <span className="text-red-400">*</span>
          </label>
          <input
            id="budget"
            type="number"
            min={1}
            max={10000}
            step={0.5}
            placeholder="e.g. 50"
            className={`form-input ${errors.budget ? 'error' : ''}`}
            {...register('budget', { valueAsNumber: true })}
          />
          {errors.budget && <p className="form-error">⚠ {errors.budget.message}</p>}
        </div>

        <div>
          <label className="form-label" htmlFor="currency">
            Currency <span className="text-red-400">*</span>
          </label>
          <select
            id="currency"
            className={`form-input ${errors.currency ? 'error' : ''}`}
            {...register('currency')}
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c} style={{ background: '#1a1330' }}>{c}</option>
            ))}
          </select>
          {errors.currency && <p className="form-error">⚠ {errors.currency.message}</p>}
        </div>
      </div>

      {/* Country */}
      <div>
        <label className="form-label" htmlFor="country">
          <Globe className="w-3.5 h-3.5 inline mr-1.5 opacity-70" />
          Country <span className="text-red-400">*</span>
        </label>
        <select
          id="country"
          className={`form-input ${errors.country ? 'error' : ''}`}
          {...register('country')}
          defaultValue=""
        >
          <option value="" disabled style={{ background: '#1a1330' }}>Select your country...</option>
          {COUNTRIES.map((c) => (
            <option key={c} value={c} style={{ background: '#1a1330' }}>{c}</option>
          ))}
        </select>
        {errors.country && <p className="form-error">⚠ {errors.country.message}</p>}
      </div>

      {/* Budget Preview */}
      {budget && numberOfPeople && budget > 0 && numberOfPeople > 0 && (
        <div className="rounded-xl border border-accent-teal/30 bg-accent-teal/10 p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-text-muted">Budget per person per day</p>
            <p className="text-xl font-bold text-accent-teal">
              {watch('currency')} {(budget / numberOfPeople).toFixed(2)}
            </p>
          </div>
          <div className="text-3xl">💰</div>
        </div>
      )}
    </div>
  );
}
