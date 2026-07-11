'use client';

import { ChefHat, Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-surface-border py-10 px-4 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-teal flex items-center justify-center">
            <ChefHat className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm text-text-secondary">
            <span className="gradient-text font-semibold">AI Cooking Planner</span> — Powered by Google Gemini
          </span>
        </div>
        <p className="text-xs text-text-muted text-center">
          © {new Date().getFullYear()} AI Cooking Planner. All rights reserved.
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> • </span>
          Meal plans are AI-generated suggestions. Always consult a nutritionist for medical dietary advice.
        </p>
      </div>
    </footer>
  );
}
