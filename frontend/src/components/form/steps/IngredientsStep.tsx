'use client';

import { UseFormRegister, FieldErrors, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import { MealPlanFormData } from '@/utils/validation';
import { useState } from 'react';
import { X, Plus } from 'lucide-react';

interface StepProps {
  register: UseFormRegister<MealPlanFormData>;
  errors: FieldErrors<MealPlanFormData>;
  watch: UseFormWatch<MealPlanFormData>;
  setValue: UseFormSetValue<MealPlanFormData>;
}

const COMMON_INGREDIENTS = [
  'Rice', 'Pasta', 'Bread', 'Eggs', 'Milk', 'Butter', 'Oil',
  'Onions', 'Garlic', 'Tomatoes', 'Potatoes', 'Carrots',
  'Chicken', 'Beef', 'Fish', 'Lentils', 'Chickpeas', 'Flour',
  'Sugar', 'Salt', 'Pepper', 'Cumin', 'Turmeric', 'Garam Masala',
];

const COMMON_EQUIPMENT = [
  'Stove', 'Oven', 'Microwave', 'Pressure Cooker', 'Air Fryer',
  'Blender', 'Food Processor', 'Wok', 'Rice Cooker', 'Slow Cooker',
  'Toaster', 'Grill', 'BBQ', 'Instant Pot',
];

function TagInput({
  label,
  tags,
  onAdd,
  onRemove,
  suggestions,
  placeholder,
  maxTags,
  tagColor = 'info',
  id,
}: {
  label: string;
  tags: string[];
  onAdd: (tag: string) => void;
  onRemove: (tag: string) => void;
  suggestions: string[];
  placeholder: string;
  maxTags: number;
  tagColor?: 'info' | 'success';
  id: string;
}) {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !tags.includes(trimmed) && tags.length < maxTags) {
      onAdd(trimmed);
      setInputValue('');
    }
  };

  return (
    <div>
      <label className="form-label">{label}</label>

      {/* Tag display */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`badge ${tagColor === 'info' ? 'badge-info' : 'badge-success'} cursor-pointer`}
              onClick={() => onRemove(tag)}
              title="Click to remove"
            >
              {tag}
              <X className="w-3 h-3 ml-1" />
            </span>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2 mb-3">
        <input
          id={id}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAdd())}
          placeholder={placeholder}
          className="form-input flex-1"
          maxLength={100}
          disabled={tags.length >= maxTags}
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={tags.length >= maxTags}
          className="btn-secondary px-4 disabled:opacity-30"
          id={`${id}-add`}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Suggestions */}
      <div>
        <p className="text-xs text-text-muted mb-2">Quick add:</p>
        <div className="flex flex-wrap gap-1.5">
          {suggestions
            .filter((s) => !tags.includes(s))
            .slice(0, 16)
            .map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => tags.length < maxTags && onAdd(s)}
                disabled={tags.length >= maxTags}
                className="px-2.5 py-1 rounded-lg text-xs border border-surface-border bg-surface text-text-muted hover:border-brand-500/40 hover:text-white transition-all duration-150 disabled:opacity-30"
              >
                + {s}
              </button>
            ))}
        </div>
      </div>

      <p className="text-xs text-text-muted mt-2">{tags.length}/{maxTags} added</p>
    </div>
  );
}

export function IngredientsStep({ register, errors, watch, setValue }: StepProps) {
  const availableIngredients = watch('availableIngredients') || [];
  const kitchenEquipment = watch('kitchenEquipment') || [];

  const addIngredient = (item: string) => {
    setValue('availableIngredients', [...availableIngredients, item], { shouldValidate: true });
  };

  const removeIngredient = (item: string) => {
    setValue('availableIngredients', availableIngredients.filter((i) => i !== item), { shouldValidate: true });
  };

  const addEquipment = (item: string) => {
    setValue('kitchenEquipment', [...kitchenEquipment, item], { shouldValidate: true });
  };

  const removeEquipment = (item: string) => {
    setValue('kitchenEquipment', kitchenEquipment.filter((e) => e !== item), { shouldValidate: true });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="mb-6">
        <h3 className="text-xl font-display font-bold text-white mb-1">Ingredients & Equipment</h3>
        <p className="text-text-secondary text-sm">
          Tell us what you already have — the AI will use these first before adding to your grocery list.
        </p>
      </div>

      {/* Available Ingredients */}
      <TagInput
        label="🥕 Available Ingredients (what you already have)"
        tags={availableIngredients}
        onAdd={addIngredient}
        onRemove={removeIngredient}
        suggestions={COMMON_INGREDIENTS}
        placeholder="e.g. rice, tomatoes, eggs..."
        maxTags={50}
        tagColor="success"
        id="available-ingredients"
      />
      {errors.availableIngredients && (
        <p className="form-error">⚠ {String(errors.availableIngredients.message)}</p>
      )}

      <div className="border-t border-surface-border" />

      {/* Kitchen Equipment */}
      <TagInput
        label="🍳 Kitchen Equipment Available"
        tags={kitchenEquipment}
        onAdd={addEquipment}
        onRemove={removeEquipment}
        suggestions={COMMON_EQUIPMENT}
        placeholder="e.g. wok, pressure cooker..."
        maxTags={10}
        tagColor="info"
        id="kitchen-equipment"
      />
      {errors.kitchenEquipment && (
        <p className="form-error">⚠ {String(errors.kitchenEquipment.message)}</p>
      )}

      {/* Summary Card */}
      {(availableIngredients.length > 0 || kitchenEquipment.length > 0) && (
        <div className="rounded-xl border border-brand-500/20 bg-brand-500/10 p-4">
          <p className="text-sm font-semibold text-brand-300 mb-2">✨ Ready to generate!</p>
          <div className="text-xs text-text-secondary space-y-1">
            {availableIngredients.length > 0 && (
              <p>🥕 {availableIngredients.length} ingredient{availableIngredients.length > 1 ? 's' : ''} available — AI will prioritize these</p>
            )}
            {kitchenEquipment.length > 0 && (
              <p>🍳 {kitchenEquipment.length} equipment item{kitchenEquipment.length > 1 ? 's' : ''} — recipes will match your kitchen</p>
            )}
          </div>
        </div>
      )}

      {availableIngredients.length === 0 && kitchenEquipment.length === 0 && (
        <div className="rounded-xl border border-surface-border bg-surface/50 p-4 text-center">
          <p className="text-text-muted text-sm">
            💡 Tip: Adding ingredients you have helps the AI generate a more targeted grocery list and saves you money!
          </p>
        </div>
      )}
    </div>
  );
}
