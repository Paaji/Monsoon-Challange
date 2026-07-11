import { render, screen, fireEvent } from '@testing-library/react';
import { MealCard } from '@/components/results/MealCard';
import { Meal } from '@/types';

const mockMeal: Meal = {
  name: 'Scrambled Eggs',
  description: 'Fluffy scrambled eggs with toast',
  cuisine: 'American',
  preparationTime: '5 minutes',
  cookingTime: '10 minutes',
  servings: 2,
  calories: 350,
  ingredients: [
    { name: 'Eggs', quantity: '4', unit: 'pieces', optional: false, category: 'Protein' },
    { name: 'Butter', quantity: '1', unit: 'tbsp', optional: false, category: 'Dairy' },
  ],
  steps: ['Crack eggs into bowl', 'Whisk well', 'Cook on medium heat'],
  estimatedCost: 3.5,
  nutritionHighlights: ['High protein', 'Rich in vitamins'],
  difficulty: 'Easy',
  tips: ['Do not overcook', 'Add milk for fluffiness'],
};

describe('MealCard', () => {
  it('renders meal name and type', () => {
    render(<MealCard meal={mockMeal} type="Breakfast" emoji="☀️" />);
    expect(screen.getByText('Scrambled Eggs')).toBeInTheDocument();
    expect(screen.getByText('Breakfast')).toBeInTheDocument();
  });

  it('renders meal description', () => {
    render(<MealCard meal={mockMeal} type="Breakfast" emoji="☀️" />);
    expect(screen.getByText('Fluffy scrambled eggs with toast')).toBeInTheDocument();
  });

  it('shows nutrition highlights', () => {
    render(<MealCard meal={mockMeal} type="Breakfast" emoji="☀️" />);
    expect(screen.getByText('High protein')).toBeInTheDocument();
  });

  it('toggles expanded view when button clicked', () => {
    render(<MealCard meal={mockMeal} type="Breakfast" emoji="☀️" />);
    const expandButton = screen.getByText(/Show ingredients/i);
    fireEvent.click(expandButton);
    expect(screen.getByText('Crack eggs into bowl')).toBeInTheDocument();
    expect(screen.getByText('Eggs')).toBeInTheDocument();
  });

  it('shows chef tips when expanded', () => {
    render(<MealCard meal={mockMeal} type="Breakfast" emoji="☀️" />);
    fireEvent.click(screen.getByText(/Show ingredients/i));
    expect(screen.getByText('Do not overcook')).toBeInTheDocument();
  });

  it('displays difficulty badge', () => {
    render(<MealCard meal={mockMeal} type="Breakfast" emoji="☀️" />);
    expect(screen.getByText('Easy')).toBeInTheDocument();
  });
});
