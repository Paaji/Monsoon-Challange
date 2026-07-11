'use client';

import { ChefHat, Sparkles } from 'lucide-react';

const COOKING_TIPS = [
  'Reading ingredient lists...',
  'Calculating nutritional balance...',
  'Checking budget constraints...',
  'Building grocery list...',
  'Creating cooking timeline...',
  'Finding ingredient substitutions...',
  'Optimizing meal prep order...',
  'Personalizing for your preferences...',
  'Almost ready...',
];

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-surface-border p-5 space-y-3">
      <div className="skeleton h-6 w-1/3 rounded-lg" />
      <div className="skeleton h-4 w-full rounded-lg" />
      <div className="skeleton h-4 w-4/5 rounded-lg" />
      <div className="skeleton h-4 w-2/3 rounded-lg" />
    </div>
  );
}

export function LoadingScreen() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-16">
      {/* Central animation */}
      <div className="relative mb-10">
        {/* Outer glow ring */}
        <div className="absolute inset-0 rounded-full bg-brand-500/20 blur-2xl scale-150 animate-pulse-slow" />
        {/* Spinning ring */}
        <div className="w-24 h-24 rounded-full border-4 border-surface-border border-t-brand-500 animate-spin" />
        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-accent-teal flex items-center justify-center animate-pulse">
            <ChefHat className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Status text */}
      <div className="text-center mb-2">
        <h2 className="text-3xl font-display font-bold gradient-text mb-2">
          Generating Your Meal Plan
        </h2>
        <p className="text-text-secondary max-w-md mx-auto">
          Our AI chef is crafting a personalized meal plan just for you.
          This usually takes 15–30 seconds.
        </p>
      </div>

      {/* Animated dots */}
      <div className="flex gap-2 my-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>

      {/* Skeleton preview */}
      <div className="w-full max-w-2xl space-y-4 mb-8">
        <p className="text-xs text-text-muted text-center mb-4 flex items-center justify-center gap-2">
          <Sparkles className="w-3 h-3 text-brand-400" />
          Preview loading...
        </p>
        {[0, 1, 2].map((i) => (
          <SkeletonCard key={i} />
        ))}
      </div>

      {/* Tips carousel */}
      <div className="text-center">
        <p className="text-xs text-text-muted">
          💡 Tip: Adding more ingredients helps save on grocery costs!
        </p>
      </div>
    </div>
  );
}
