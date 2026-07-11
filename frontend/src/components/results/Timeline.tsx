'use client';

import { useState } from 'react';
import { TimelineItem } from '@/types';
import { Clock, CheckSquare, Square } from 'lucide-react';

interface TimelineProps {
  items: TimelineItem[];
}

const TYPE_COLORS: Record<string, string> = {
  Prep: 'bg-brand-500/20 border-brand-500/40 text-brand-300',
  Cook: 'bg-accent-orange/20 border-accent-orange/40 text-accent-orange',
  Rest: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300',
  Shopping: 'bg-accent-teal/20 border-accent-teal/40 text-accent-teal',
};

const MEAL_EMOJIS: Record<string, string> = {
  Breakfast: '☀️',
  Lunch: '🌤️',
  Dinner: '🌙',
  General: '📋',
};

const PRIORITY_DOT: Record<string, string> = {
  High: 'bg-red-400',
  Medium: 'bg-amber-400',
  Low: 'bg-emerald-400',
};

export function Timeline({ items }: TimelineProps) {
  const [completed, setCompleted] = useState<Set<number>>(new Set());

  if (items.length === 0) {
    return (
      <div className="card text-center py-12">
        <Clock className="w-12 h-12 text-text-muted mx-auto mb-4" />
        <p className="text-text-secondary">No timeline generated</p>
      </div>
    );
  }

  const toggleCompleted = (index: number) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      next.has(index) ? next.delete(index) : next.add(index);
      return next;
    });
  };

  const completedCount = completed.size;

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="card mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-xl text-white">Cooking Timeline</h3>
            <p className="text-text-secondary text-sm mt-1">{items.length} tasks • Click to check off</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold font-display gradient-text">
              {completedCount}/{items.length}
            </p>
            <p className="text-xs text-text-muted">completed</p>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4 h-2 bg-surface-border rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${(completedCount / items.length) * 100}%`,
              background: 'linear-gradient(90deg, #bc4ff0, #00d4aa)',
            }}
          />
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        {items.map((item, index) => {
          const isDone = completed.has(index);
          const typeColor = TYPE_COLORS[item.type] ?? TYPE_COLORS.Prep;
          const mealEmoji = MEAL_EMOJIS[item.meal] ?? '📋';
          const priorityDot = PRIORITY_DOT[item.priority] ?? PRIORITY_DOT.Medium;

          return (
            <div key={index} className="relative flex gap-4 mb-4">
              {/* Connector */}
              {index < items.length - 1 && (
                <div className="absolute left-5 top-10 bottom-0 w-px bg-surface-border" style={{ zIndex: 0 }} />
              )}

              {/* Time bubble */}
              <div className="relative flex-shrink-0 z-10">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 text-xs font-bold
                  ${isDone
                    ? 'bg-emerald-500 border-emerald-400 text-white'
                    : 'bg-surface-card border-surface-border text-brand-400'
                  }
                `}>
                  {isDone ? '✓' : (
                    <Clock className="w-4 h-4" />
                  )}
                </div>
              </div>

              {/* Content */}
              <div
                className={`
                  flex-1 card mb-0 cursor-pointer transition-all duration-200
                  ${isDone ? 'opacity-60' : 'hover:border-brand-500/30'}
                `}
                onClick={() => toggleCompleted(index)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-brand-300 font-mono text-sm font-bold">{item.time}</span>
                      <span className={`badge text-xs border ${typeColor}`}>{item.type}</span>
                      <span className="text-sm">{mealEmoji}</span>
                      <span className="text-xs text-text-muted">{item.meal}</span>
                    </div>
                    <p className={`font-medium text-sm ${isDone ? 'line-through text-text-muted' : 'text-white'}`}>
                      {item.task}
                    </p>
                    <p className="text-xs text-text-muted mt-1">⏱ {item.duration}</p>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {/* Priority indicator */}
                    <div className="flex items-center gap-1">
                      <div className={`w-2 h-2 rounded-full ${priorityDot}`} />
                      <span className="text-xs text-text-muted hidden sm:inline">{item.priority}</span>
                    </div>
                    {isDone
                      ? <CheckSquare className="w-5 h-5 text-emerald-400" />
                      : <Square className="w-5 h-5 text-text-muted" />
                    }
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {completedCount === items.length && items.length > 0 && (
        <div className="card text-center border border-emerald-500/30 bg-emerald-500/10 mt-4">
          <p className="text-2xl mb-2">🎉</p>
          <p className="font-display font-bold text-emerald-400 text-lg">All tasks complete!</p>
          <p className="text-text-secondary text-sm">Enjoy your delicious meals!</p>
        </div>
      )}
    </div>
  );
}
