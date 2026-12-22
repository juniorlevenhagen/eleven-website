import React from 'react';

interface StepIndicatorProps {
  currentStep: number;
  steps: { number: number; label: string }[];
}

export const StepIndicator = ({ currentStep, steps }: StepIndicatorProps) => (
  <div className="mb-10">
    <ol className="mb-4 flex items-center justify-between gap-2" aria-label="Etapas">
      {steps.map((step) => {
        const done = step.number < currentStep;
        const active = step.number === currentStep;
        return (
          <li
            key={step.number}
            aria-current={active ? 'step' : undefined}
            className={`flex items-center gap-3 text-sm ${
              active ? 'text-white' : done ? 'text-white/60' : 'text-white/30'
            } ${active ? '' : 'hidden sm:flex'}`}
          >
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold ${
                active || done
                  ? 'border-[#c6ff3d] bg-[#c6ff3d] text-black'
                  : 'border-white/15'
              }`}
            >
              0{step.number}
            </span>
            {step.label}
          </li>
        );
      })}
    </ol>
    <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#c6ff3d] to-[#7cf5ff] transition-all duration-500"
        style={{ width: `${(currentStep / steps.length) * 100}%` }}
      />
    </div>
  </div>
);
