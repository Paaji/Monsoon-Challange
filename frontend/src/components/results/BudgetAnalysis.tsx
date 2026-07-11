'use client';

import { BudgetAnalysis as BudgetAnalysisType } from '@/types';
import { DollarSign, TrendingUp, TrendingDown, Lightbulb } from 'lucide-react';

interface BudgetAnalysisProps {
  analysis: BudgetAnalysisType;
}

const RATING_CONFIG = {
  Excellent: { color: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500/30', emoji: '🌟' },
  Good: { color: 'text-teal-400', bg: 'bg-teal-500/20', border: 'border-teal-500/30', emoji: '👍' },
  Fair: { color: 'text-amber-400', bg: 'bg-amber-500/20', border: 'border-amber-500/30', emoji: '⚠️' },
  Poor: { color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30', emoji: '⚡' },
} as const;

function CostBar({ label, amount, total, currency }: { label: string; amount?: number; total: number; currency: string }) {
  const pct = total > 0 && amount ? Math.min((amount / total) * 100, 100) : 0;
  const emojis: Record<string, string> = { breakfast: '☀️', lunch: '🌤️', dinner: '🌙', groceries: '🛒' };

  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-text-secondary capitalize">
          {emojis[label.toLowerCase()] ?? '📦'} {label}
        </span>
        <span className="font-semibold text-white">
          {currency} {(amount ?? 0).toFixed(2)}
          <span className="text-text-muted text-xs ml-1">({pct.toFixed(0)}%)</span>
        </span>
      </div>
      <div className="h-2 bg-surface-border rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #bc4ff0, #00d4aa)',
          }}
        />
      </div>
    </div>
  );
}

export function BudgetAnalysis({ analysis }: BudgetAnalysisProps) {
  const rating = analysis.affordabilityRating;
  const ratingConfig = RATING_CONFIG[rating] ?? RATING_CONFIG.Good;
  const difference = Math.abs(analysis.budgetDifference ?? 0);

  return (
    <div className="space-y-5 animate-fade-in">

      {/* Main score card */}
      <div className={`card border ${ratingConfig.border} ${ratingConfig.bg}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="text-5xl">{ratingConfig.emoji}</div>
          <div className="flex-1">
            <p className="text-xs text-text-muted mb-1">Affordability Rating</p>
            <p className={`text-3xl font-display font-bold ${ratingConfig.color}`}>
              {rating}
            </p>
            <p className="text-sm text-text-secondary mt-1">
              {analysis.isWithinBudget
                ? `Your meal plan fits comfortably within your budget. You save ${analysis.currency} ${difference.toFixed(2)}!`
                : `Your meal plan exceeds your budget by ${analysis.currency} ${difference.toFixed(2)}. Check the tips below.`
              }
            </p>
          </div>
          <div className="text-right">
            {analysis.isWithinBudget
              ? <TrendingDown className="w-10 h-10 text-emerald-400 mx-auto" />
              : <TrendingUp className="w-10 h-10 text-red-400 mx-auto" />
            }
          </div>
        </div>
      </div>

      {/* Cost comparison */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card text-center">
          <DollarSign className="w-6 h-6 text-brand-400 mx-auto mb-2" />
          <p className="text-xs text-text-muted mb-1">Estimated Cost</p>
          <p className="text-3xl font-display font-bold text-white">
            {analysis.currency} {(analysis.totalEstimatedCost ?? 0).toFixed(2)}
          </p>
        </div>
        <div className="card text-center">
          <DollarSign className="w-6 h-6 text-accent-teal mx-auto mb-2" />
          <p className="text-xs text-text-muted mb-1">Your Budget</p>
          <p className="text-3xl font-display font-bold text-accent-teal">
            {analysis.currency} {(analysis.userBudget ?? 0).toFixed(2)}
          </p>
        </div>
      </div>

      {/* Breakdown by meal */}
      {analysis.breakdownByMeal && (
        <div className="card">
          <h3 className="font-display font-bold text-lg mb-5">Cost Breakdown</h3>
          {Object.entries(analysis.breakdownByMeal).map(([key, value]) =>
            value != null ? (
              <CostBar
                key={key}
                label={key}
                amount={value as number}
                total={analysis.totalEstimatedCost ?? 0}
                currency={analysis.currency}
              />
            ) : null
          )}
        </div>
      )}

      {/* Cost saving tips */}
      {analysis.costSavingTips && analysis.costSavingTips.length > 0 && (
        <div className="card border border-accent-gold/20 bg-accent-gold/5">
          <h3 className="flex items-center gap-2 font-display font-bold text-lg mb-4 text-accent-gold">
            <Lightbulb className="w-5 h-5" />
            Money-Saving Tips
          </h3>
          <ul className="space-y-3">
            {analysis.costSavingTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-gold/20 text-accent-gold text-xs flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                <p className="text-sm text-text-secondary leading-relaxed">{tip}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
