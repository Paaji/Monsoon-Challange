'use client';

import { ChefHat, Sparkles, Moon } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-surface-border backdrop-blur-sm bg-surface/80">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group" aria-label="AI Cooking Planner Home">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-teal flex items-center justify-center transition-transform group-hover:scale-110">
            <ChefHat className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-lg">
            <span className="gradient-text">AI</span> Cooking Planner
          </span>
        </a>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <a
            href="#planner"
            className="text-sm text-text-secondary hover:text-white transition-colors duration-200"
          >
            Plan Now
          </a>
          <a
            href="#features"
            className="text-sm text-text-secondary hover:text-white transition-colors duration-200"
          >
            Features
          </a>
        </nav>

        {/* CTA */}
        <a
          href="#planner"
          className="flex items-center gap-2 text-sm bg-brand-500/20 hover:bg-brand-500/30 border border-brand-500/40 text-brand-300 rounded-xl px-4 py-2 transition-all duration-200"
          id="header-cta"
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">Generate Plan</span>
        </a>
      </div>
    </header>
  );
}
