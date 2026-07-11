'use client';

import { ChefHat, Sparkles, ArrowDown, Clock, DollarSign, ShoppingCart, Calendar } from 'lucide-react';

const features = [
  {
    icon: <ChefHat className="w-6 h-6" />,
    title: 'Personalized Meals',
    description: 'Breakfast, lunch & dinner tailored to your diet, preferences, and skill level.',
    color: 'text-brand-400',
    bg: 'bg-brand-500/20',
  },
  {
    icon: <ShoppingCart className="w-6 h-6" />,
    title: 'Smart Grocery List',
    description: 'Auto-grouped shopping list with estimated costs and available ingredient tracking.',
    color: 'text-accent-teal',
    bg: 'bg-accent-teal/20',
  },
  {
    icon: <DollarSign className="w-6 h-6" />,
    title: 'Budget Analysis',
    description: 'Know exactly how much you\'ll spend and get tips to stay within your budget.',
    color: 'text-accent-gold',
    bg: 'bg-accent-gold/20',
  },
  {
    icon: <Calendar className="w-6 h-6" />,
    title: 'Cooking Timeline',
    description: 'A chronological step-by-step checklist so you never miss a cooking step.',
    color: 'text-accent-orange',
    bg: 'bg-accent-orange/20',
  },
];

export function HeroSection() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 md:py-32 px-4">
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-brand-600/20 blur-3xl animate-pulse-slow" />
          <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-accent-teal/15 blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 rounded-full bg-brand-800/20 blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-2 text-sm text-brand-300 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            Powered by Google Gemini AI
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-tight mb-6 animate-slide-up">
            Your AI{' '}
            <span className="gradient-text">Cooking</span>
            <br />
            <span className="gradient-text-orange">Planner</span>
          </h1>

          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Generate a complete personalized meal plan — breakfast, lunch, dinner, grocery list, 
            budget analysis, and cooking timeline — in seconds.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {[
              { label: 'Meal Plans', value: '1M+', icon: '🍽️' },
              { label: 'Cuisines Supported', value: '50+', icon: '🌍' },
              { label: 'Diet Types', value: '7', icon: '🥗' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-bold font-display gradient-text">{stat.value}</div>
                <div className="text-xs text-text-muted">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <a href="#planner" className="btn-primary text-lg px-10 py-4" id="hero-cta-primary">
              <ChefHat className="w-5 h-5" />
              Generate My Meal Plan
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="mt-16 flex justify-center animate-bounce opacity-50">
            <ArrowDown className="w-6 h-6 text-text-muted" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 border-t border-surface-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Everything You Need to{' '}
              <span className="gradient-text">Cook Smart</span>
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Our AI doesn't just give you recipes — it plans your entire cooking day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {features.map((feature) => (
              <div key={feature.title} className="card group">
                <div className={`w-12 h-12 rounded-xl ${feature.bg} ${feature.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                  {feature.icon}
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
