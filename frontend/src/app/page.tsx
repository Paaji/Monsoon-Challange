'use client';

import { useState } from 'react';
import { MealPlanResponse } from '@/types';
import { useMealPlan } from '@/hooks/useMealPlan';
import { MealPlanForm } from '@/components/form/MealPlanForm';
import { MealPlanResults } from '@/components/results/MealPlanResults';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { HeroSection } from '@/components/layout/HeroSection';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  const { mealPlan, loadingState, error, generateMealPlan, reset } = useMealPlan();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {loadingState === 'idle' && (
          <>
            <HeroSection />
            <section id="planner" className="py-16 px-4">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                    Create Your{' '}
                    <span className="gradient-text">AI Meal Plan</span>
                  </h2>
                  <p className="text-text-secondary max-w-2xl mx-auto">
                    Fill in your preferences below and our AI will generate a complete, 
                    personalized cooking plan tailored just for you.
                  </p>
                </div>
                <MealPlanForm onSubmit={generateMealPlan} />
              </div>
            </section>
          </>
        )}

        {loadingState === 'loading' && <LoadingScreen />}

        {loadingState === 'success' && mealPlan && (
          <MealPlanResults mealPlan={mealPlan} onReset={reset} />
        )}

        {loadingState === 'error' && (
          <section className="py-32 px-4 text-center">
            <div className="max-w-md mx-auto card">
              <div className="text-6xl mb-4">😕</div>
              <h3 className="text-2xl font-display font-bold mb-3 text-red-400">
                Something went wrong
              </h3>
              <p className="text-text-secondary mb-6">
                {error?.message || 'Failed to generate meal plan. Please try again.'}
              </p>
              <button
                onClick={reset}
                className="btn-primary"
                id="retry-button"
              >
                Try Again
              </button>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
