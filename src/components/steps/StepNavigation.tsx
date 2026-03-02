'use client';

import { useAppContext } from '@/contexts/AppContext';
import { Step } from '@/lib/types';

const STEPS: { step: Step; label: string }[] = [
  { step: 1, label: 'Brain Dump' },
  { step: 2, label: 'Priority' },
  { step: 3, label: 'Timebox' },
];

export default function StepNavigation() {
  const { state, dispatch } = useAppContext();
  const currentStep = state.currentStep;

  const goTo = (step: Step) => {
    dispatch({ type: 'SET_STEP', payload: { step } });
  };

  const canGoNext = currentStep < 3;
  const canGoPrev = currentStep > 1;

  return (
    <div className="flex flex-col gap-4">
      {/* Step indicators */}
      <div className="flex items-center justify-center gap-1">
        {STEPS.map(({ step, label }, i) => (
          <div key={step} className="flex items-center">
            <button
              onClick={() => goTo(step)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                step === currentStep
                  ? 'bg-blue-500 text-white'
                  : step < currentStep
                  ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs">
                {step}
              </span>
              {label}
            </button>
            {i < STEPS.length - 1 && (
              <div className="w-8 h-px bg-gray-300 mx-1" />
            )}
          </div>
        ))}
      </div>

      {/* Prev / Next buttons */}
      <div className="flex justify-between">
        <button
          onClick={() => canGoPrev && goTo((currentStep - 1) as Step)}
          disabled={!canGoPrev}
          className="px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          이전
        </button>
        <button
          onClick={() => canGoNext && goTo((currentStep + 1) as Step)}
          disabled={!canGoNext}
          className="px-4 py-2 text-sm rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          다음
        </button>
      </div>
    </div>
  );
}
