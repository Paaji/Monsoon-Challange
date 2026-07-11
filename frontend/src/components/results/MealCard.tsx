'use client';

import { useState } from 'react';
import { Meal } from '@/types';
import { ChevronDown, ChevronUp, Clock, Flame, DollarSign, Users } from 'lucide-react';

interface MealCardProps {
  meal: Meal;
  type: 'Breakfast' | 'Lunch' | 'Dinner';
  emoji: string;
}

const DIFFICULTY_COLORS = {
  Easy: 'badge-success',
  Medium: 'badge-warning',
  Hard: 'badge-error',
} as const;

export function MealCard({ meal, type, emoji }: MealCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="card animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500/30 to-accent-teal/20 flex items-center justify-center text-2xl border border-brand-500/20">
            {emoji}
          </div>
          <div>
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">{type}</p>
            <h3 className="text-xl font-display font-bold text-white">{meal.name}</h3>
            <p className="text-sm text-text-secondary">{meal.cuisine}</p>
          </div>
        </div>
        {meal.difficulty && (
          <span className={`badge ${DIFFICULTY_COLORS[meal.difficulty] ?? 'badge-info'}`}>
            {meal.difficulty}
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-text-secondary text-sm mb-5 leading-relaxed">{meal.description}</p>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <div className="rounded-xl bg-surface/80 border border-surface-border p-3 text-center">
          <Clock className="w-4 h-4 text-brand-400 mx-auto mb-1" />
          <p className="text-xs text-text-muted">Prep</p>
          <p className="text-sm font-semibold text-white">{meal.preparationTime}</p>
        </div>
        <div className="rounded-xl bg-surface/80 border border-surface-border p-3 text-center">
          <Clock className="w-4 h-4 text-accent-orange mx-auto mb-1" />
          <p className="text-xs text-text-muted">Cook</p>
          <p className="text-sm font-semibold text-white">{meal.cookingTime}</p>
        </div>
        <div className="rounded-xl bg-surface/80 border border-surface-border p-3 text-center">
          <Flame className="w-4 h-4 text-red-400 mx-auto mb-1" />
          <p className="text-xs text-text-muted">Calories</p>
          <p className="text-sm font-semibold text-white">{meal.calories ?? '--'} kcal</p>
        </div>
        <div className="rounded-xl bg-surface/80 border border-surface-border p-3 text-center">
          <DollarSign className="w-4 h-4 text-accent-teal mx-auto mb-1" />
          <p className="text-xs text-text-muted">Est. Cost</p>
          <p className="text-sm font-semibold text-white">
            {meal.estimatedCost != null ? `$${meal.estimatedCost.toFixed(2)}` : '--'}
          </p>
        </div>
      </div>

      {/* Nutrition Highlights */}
      {meal.nutritionHighlights && meal.nutritionHighlights.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-5">
          {meal.nutritionHighlights.map((nh) => (
            <span key={nh} className="badge badge-info text-xs">
              {nh}
            </span>
          ))}
        </div>
      )}

      {/* Expand toggle */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-center gap-2 py-2 text-sm text-text-muted hover:text-white border border-surface-border rounded-xl transition-all duration-200 hover:border-brand-500/40"
        id={`expand-${type.toLowerCase()}`}
      >
        {expanded ? (
          <><ChevronUp className="w-4 h-4" /> Hide details</>
        ) : (
          <><ChevronDown className="w-4 h-4" /> Show ingredients & steps</>
        )}
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="mt-6 space-y-6 animate-slide-down">
          {/* Ingredients */}
          {meal.ingredients && meal.ingredients.length > 0 && (
            <div>
              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                🧂 Ingredients
                <span className="badge badge-info text-xs">{meal.ingredients.length} items</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {meal.ingredients.map((ing, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-lg bg-surface/60 border border-surface-border px-3 py-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-teal flex-shrink-0" />
                    <span className="text-sm text-white">{ing.name}</span>
                    <span className="ml-auto text-xs text-text-muted">
                      {ing.quantity} {ing.unit}
                    </span>
                    {ing.optional && (
                      <span className="text-xs text-text-muted italic">(opt.)</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Steps */}
          {meal.steps && meal.steps.length > 0 && (
            <div>
              <h4 className="font-semibold text-white mb-3">📋 Cooking Steps</h4>
              <ol className="space-y-3">
                {meal.steps.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-500/30 border border-brand-500/40 text-brand-300 text-xs flex items-center justify-center font-bold">
                      {i + 1}
                    </span>
                    <p className="text-sm text-text-secondary leading-relaxed pt-0.5">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Tips */}
          {meal.tips && meal.tips.length > 0 && (
            <div className="rounded-xl border border-accent-gold/20 bg-accent-gold/10 p-4">
              <h4 className="font-semibold text-accent-gold mb-2 text-sm">💡 Chef's Tips</h4>
              <ul className="space-y-1.5">
                {meal.tips.map((tip, i) => (
                  <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                    <span className="text-accent-gold text-xs mt-0.5">✦</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
