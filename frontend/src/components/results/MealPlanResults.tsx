'use client';

import { useState } from 'react';
import { MealPlanResponse } from '@/types';
import { MealCard } from './MealCard';
import { GroceryList } from './GroceryList';
import { BudgetAnalysis } from './BudgetAnalysis';
import { Timeline } from './Timeline';
import { Substitutions } from './Substitutions';
import { RotateCcw, Download, ChefHat, Lightbulb } from 'lucide-react';

interface MealPlanResultsProps {
  mealPlan: MealPlanResponse;
  onReset: () => void;
}

const TABS = [
  { id: 'meals', label: 'Meals', emoji: '🍽️' },
  { id: 'grocery', label: 'Grocery', emoji: '🛒' },
  { id: 'budget', label: 'Budget', emoji: '💰' },
  { id: 'timeline', label: 'Timeline', emoji: '⏰' },
  { id: 'substitutions', label: 'Substitutions', emoji: '🔄' },
] as const;

type Tab = typeof TABS[number]['id'];

export function MealPlanResults({ mealPlan, onReset }: MealPlanResultsProps) {
  const [activeTab, setActiveTab] = useState<Tab>('meals');

  const handlePrint = () => window.print();

  return (
    <section className="py-10 px-4 animate-fade-in">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-teal flex items-center justify-center">
                <ChefHat className="w-4 h-4 text-white" />
              </div>
              <span className="badge badge-success">✓ Plan Generated</span>
            </div>
            <h2 className="text-3xl font-display font-bold">
              Your <span className="gradient-text">Meal Plan</span>
            </h2>
            {mealPlan.generatedFor && (
              <p className="text-text-secondary text-sm mt-1">
                Personalized for {mealPlan.generatedFor}
              </p>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={handlePrint}
              className="btn-secondary text-sm"
              id="print-plan-button"
              title="Print meal plan"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
            <button
              onClick={onReset}
              className="btn-secondary text-sm"
              id="generate-new-button"
            >
              <RotateCcw className="w-4 h-4" />
              New Plan
            </button>
          </div>
        </div>

        {/* Budget quick-status */}
        {mealPlan.budgetAnalysis && (
          <div className={`
            mb-6 rounded-xl border p-4 flex items-center justify-between
            ${mealPlan.budgetAnalysis.isWithinBudget
              ? 'border-emerald-500/30 bg-emerald-500/10'
              : 'border-red-500/30 bg-red-500/10'
            }
          `}>
            <div>
              <p className="text-xs text-text-muted">Estimated Total Cost</p>
              <p className={`text-2xl font-bold font-display ${mealPlan.budgetAnalysis.isWithinBudget ? 'text-emerald-400' : 'text-red-400'}`}>
                {mealPlan.budgetAnalysis.currency} {mealPlan.budgetAnalysis.totalEstimatedCost?.toFixed(2) ?? '--'}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-text-muted">Your Budget</p>
              <p className="text-lg font-semibold text-white">
                {mealPlan.budgetAnalysis.currency} {mealPlan.budgetAnalysis.userBudget?.toFixed(2) ?? '--'}
              </p>
              <p className={`text-xs mt-1 ${mealPlan.budgetAnalysis.isWithinBudget ? 'text-emerald-400' : 'text-red-400'}`}>
                {mealPlan.budgetAnalysis.isWithinBudget
                  ? `✓ ${mealPlan.budgetAnalysis.currency} ${Math.abs(mealPlan.budgetAnalysis.budgetDifference ?? 0).toFixed(2)} under budget`
                  : `⚠ ${mealPlan.budgetAnalysis.currency} ${Math.abs(mealPlan.budgetAnalysis.budgetDifference ?? 0).toFixed(2)} over budget`
                }
              </p>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 bg-surface-card rounded-xl p-1 mb-8 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex-1 min-w-max flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200
                ${activeTab === tab.id
                  ? 'bg-brand-500 text-white shadow-brand'
                  : 'text-text-muted hover:text-white hover:bg-surface-hover'
                }
              `}
              id={`tab-${tab.id}`}
            >
              <span>{tab.emoji}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in">
          {activeTab === 'meals' && (
            <div className="space-y-6">
              {mealPlan.breakfast && (
                <MealCard meal={mealPlan.breakfast} type="Breakfast" emoji="☀️" />
              )}
              {mealPlan.lunch && (
                <MealCard meal={mealPlan.lunch} type="Lunch" emoji="🌤️" />
              )}
              {mealPlan.dinner && (
                <MealCard meal={mealPlan.dinner} type="Dinner" emoji="🌙" />
              )}

              {/* Healthy suggestions */}
              {mealPlan.healthySuggestions && mealPlan.healthySuggestions.length > 0 && (
                <div className="card">
                  <h3 className="flex items-center gap-2 font-display font-bold text-lg mb-4">
                    <Lightbulb className="w-5 h-5 text-accent-gold" />
                    Healthy Suggestions
                  </h3>
                  <ul className="space-y-2">
                    {mealPlan.healthySuggestions.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                        <span className="text-accent-teal mt-0.5">✦</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'grocery' && mealPlan.groceryList && (
            <GroceryList categories={mealPlan.groceryList} currency={mealPlan.budgetAnalysis?.currency} />
          )}

          {activeTab === 'budget' && mealPlan.budgetAnalysis && (
            <BudgetAnalysis analysis={mealPlan.budgetAnalysis} />
          )}

          {activeTab === 'timeline' && mealPlan.timeline && (
            <Timeline items={mealPlan.timeline} />
          )}

          {activeTab === 'substitutions' && mealPlan.substitutions && (
            <Substitutions substitutions={mealPlan.substitutions} />
          )}
        </div>
      </div>
    </section>
  );
}
