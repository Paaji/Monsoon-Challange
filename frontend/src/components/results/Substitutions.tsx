'use client';

import { Substitution } from '@/types';
import { RefreshCw, CheckCircle } from 'lucide-react';

interface SubstitutionsProps {
  substitutions: Substitution[];
}

export function Substitutions({ substitutions }: SubstitutionsProps) {
  if (substitutions.length === 0) {
    return (
      <div className="card text-center py-12">
        <RefreshCw className="w-12 h-12 text-text-muted mx-auto mb-4" />
        <p className="text-text-secondary">No substitutions needed</p>
        <p className="text-xs text-text-muted mt-2">
          All ingredients in your plan should be easy to find!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-2 mb-2">
        <RefreshCw className="w-5 h-5 text-brand-400" />
        <h3 className="font-display font-bold text-xl text-white">Ingredient Substitutions</h3>
        <span className="badge badge-info">{substitutions.length}</span>
      </div>
      <p className="text-text-secondary text-sm mb-6">
        Here are budget-friendly and diet-compatible alternatives to ingredients in your plan.
      </p>

      {substitutions.map((sub, index) => (
        <div key={index} className="card">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="text-xs text-text-muted mb-1">Original Ingredient</p>
              <h4 className="text-lg font-display font-bold text-white">
                🔄 {sub.originalIngredient}
              </h4>
            </div>
            <div className="flex items-center gap-2">
              {sub.dietCompatible && (
                <span className="badge badge-success text-xs">
                  <CheckCircle className="w-3 h-3" />
                  Diet Safe
                </span>
              )}
            </div>
          </div>

          {/* Reason */}
          {sub.reason && (
            <div className="rounded-lg bg-brand-500/10 border border-brand-500/20 px-3 py-2 mb-4">
              <p className="text-xs text-text-muted mb-0.5">Why substitute?</p>
              <p className="text-sm text-brand-200">{sub.reason}</p>
            </div>
          )}

          {/* Alternatives */}
          <div>
            <p className="text-xs text-text-muted mb-2">Alternatives</p>
            <div className="flex flex-wrap gap-2">
              {sub.alternatives.map((alt) => (
                <span
                  key={alt}
                  className="px-3 py-1.5 rounded-full bg-accent-teal/15 border border-accent-teal/30 text-accent-teal text-sm font-medium"
                >
                  ✦ {alt}
                </span>
              ))}
            </div>
          </div>

          {/* Cost saving */}
          {sub.costSaving && (
            <div className="mt-4 rounded-lg bg-accent-gold/10 border border-accent-gold/20 px-3 py-2">
              <p className="text-xs text-accent-gold">
                💰 Cost Saving: <span className="font-semibold">{sub.costSaving}</span>
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
