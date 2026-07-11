'use client';

interface Step {
  id: number;
  title: string;
  description: string;
}

interface FormProgressBarProps {
  currentStep: number;
  steps: Step[];
}

export function FormProgressBar({ currentStep, steps }: FormProgressBarProps) {
  return (
    <div className="mb-2">
      {/* Step indicators */}
      <div className="flex items-center justify-between mb-4">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <div key={step.id} className="flex items-center flex-1">
              {/* Circle */}
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300
                    ${isCompleted
                      ? 'bg-accent-teal text-surface shadow-teal'
                      : isCurrent
                      ? 'bg-brand-500 text-white shadow-brand ring-4 ring-brand-500/20'
                      : 'bg-surface-border text-text-muted'
                    }
                  `}
                >
                  {isCompleted ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>
                {/* Label */}
                <div className="mt-2 text-center hidden sm:block">
                  <p className={`text-xs font-semibold ${isCurrent ? 'text-white' : isCompleted ? 'text-accent-teal' : 'text-text-muted'}`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-text-muted hidden md:block">{step.description}</p>
                </div>
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-3 mb-8 sm:mb-0 transition-all duration-500 rounded-full"
                  style={{
                    background: index < currentStep
                      ? 'linear-gradient(90deg, #00d4aa, #00d4aa)'
                      : 'rgba(45, 34, 80, 1)'
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Current step label on mobile */}
      <div className="sm:hidden text-center mt-4">
        <p className="text-sm font-semibold text-white">{steps[currentStep]?.title}</p>
        <p className="text-xs text-text-muted">{steps[currentStep]?.description}</p>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-surface-border rounded-full mt-4 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${((currentStep) / (steps.length - 1)) * 100}%`,
            background: 'linear-gradient(90deg, #bc4ff0, #00d4aa)',
          }}
        />
      </div>

      <p className="text-xs text-text-muted text-right mt-1">
        Step {currentStep + 1} of {steps.length}
      </p>
    </div>
  );
}
