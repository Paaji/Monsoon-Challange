'use client';

import { useState } from 'react';
import { GroceryCategory } from '@/types';
import { ShoppingCart, Check, ChevronDown, ChevronUp } from 'lucide-react';

interface GroceryListProps {
  categories: GroceryCategory[];
  currency?: string;
}

const CATEGORY_EMOJIS: Record<string, string> = {
  Vegetables: '🥦',
  Fruits: '🍎',
  Protein: '🥩',
  Dairy: '🥛',
  Grains: '🌾',
  Spices: '🌶️',
  Frozen: '🧊',
  Other: '📦',
};

export function GroceryList({ categories, currency = '$' }: GroceryListProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(categories.map((c) => c.category))
  );

  const totalItems = categories.reduce((sum, cat) => sum + cat.items.length, 0);
  const totalCost = categories.reduce((sum, cat) => sum + (cat.estimatedCost ?? 0), 0);

  const toggleItem = (key: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      next.has(category) ? next.delete(category) : next.add(category);
      return next;
    });
  };

  if (categories.length === 0) {
    return (
      <div className="card text-center py-12">
        <ShoppingCart className="w-12 h-12 text-text-muted mx-auto mb-4" />
        <p className="text-text-secondary">No grocery items generated</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Summary */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-6 h-6 text-brand-400" />
            <div>
              <p className="font-display font-bold text-xl text-white">{totalItems} Items to Buy</p>
              <p className="text-xs text-text-muted">{checkedItems.size} of {totalItems} checked off</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-text-muted">Estimated Total</p>
            <p className="text-2xl font-bold font-display text-accent-teal">
              {currency} {totalCost.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Progress bar */}
        {totalItems > 0 && (
          <div className="mt-4">
            <div className="h-2 bg-surface-border rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(checkedItems.size / totalItems) * 100}%`,
                  background: 'linear-gradient(90deg, #bc4ff0, #00d4aa)',
                }}
              />
            </div>
            <p className="text-xs text-text-muted mt-1">Shopping progress</p>
          </div>
        )}
      </div>

      {/* Categories */}
      {categories.map((category) => {
        const isExpanded = expandedCategories.has(category.category);
        const emoji = CATEGORY_EMOJIS[category.category] ?? '🛍️';
        const categoryChecked = category.items.filter((item) =>
          checkedItems.has(`${category.category}-${item.name}`)
        ).length;

        return (
          <div key={category.category} className="card">
            {/* Category header */}
            <button
              type="button"
              onClick={() => toggleCategory(category.category)}
              className="w-full flex items-center justify-between"
              id={`grocery-${category.category.toLowerCase()}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{emoji}</span>
                <div className="text-left">
                  <p className="font-semibold text-white">{category.category}</p>
                  <p className="text-xs text-text-muted">
                    {categoryChecked}/{category.items.length} items • {currency}{' '}
                    {(category.estimatedCost ?? 0).toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {categoryChecked === category.items.length && category.items.length > 0 && (
                  <span className="badge badge-success text-xs">Done ✓</span>
                )}
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-text-muted" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-text-muted" />
                )}
              </div>
            </button>

            {/* Items */}
            {isExpanded && (
              <div className="mt-4 space-y-2 animate-slide-down">
                {category.items.map((item) => {
                  const key = `${category.category}-${item.name}`;
                  const isChecked = checkedItems.has(key);

                  return (
                    <div
                      key={key}
                      onClick={() => toggleItem(key)}
                      className={`
                        flex items-center gap-3 rounded-xl px-3 py-2.5 cursor-pointer transition-all duration-200 border
                        ${isChecked
                          ? 'bg-emerald-500/10 border-emerald-500/30 opacity-60'
                          : 'bg-surface/60 border-surface-border hover:border-brand-500/30'
                        }
                      `}
                    >
                      {/* Checkbox */}
                      <div className={`
                        w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border transition-all duration-200
                        ${isChecked ? 'bg-emerald-500 border-emerald-500' : 'border-surface-border'}
                      `}>
                        {isChecked && <Check className="w-3 h-3 text-white" />}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium ${isChecked ? 'line-through text-text-muted' : 'text-white'}`}>
                          {item.name}
                        </p>
                        <p className="text-xs text-text-muted">
                          {item.quantity} {item.unit}
                          {item.isAvailable && (
                            <span className="ml-2 text-emerald-400">✓ You have this</span>
                          )}
                        </p>
                      </div>

                      {item.estimatedCost != null && (
                        <p className="text-sm font-semibold text-accent-teal flex-shrink-0">
                          {currency} {item.estimatedCost.toFixed(2)}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
