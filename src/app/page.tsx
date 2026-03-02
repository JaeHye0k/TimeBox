'use client';

import { AppProvider, useAppContext } from '@/contexts/AppContext';
import BrainDumpInput from '@/components/brain-dump/BrainDumpInput';
import BrainDumpList from '@/components/brain-dump/BrainDumpList';
import PrioritySelector from '@/components/priority/PrioritySelector';
import TimeTable from '@/components/timebox/TimeTable';
import StepNavigation from '@/components/steps/StepNavigation';

const STEP_TITLES: Record<number, string> = {
  1: '머릿속 할 일을 모두 쏟아내세요',
  2: '오늘 집중할 3가지를 고르세요',
  3: '시간표에 배치하세요',
};

function StepContent() {
  const { state } = useAppContext();
  const { currentStep } = state;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-1">TimeBox</h1>
        <p className="text-center text-gray-500 text-sm mb-6">{STEP_TITLES[currentStep]}</p>

        <StepNavigation />

        <div className="mt-6">
          {currentStep === 1 && (
            <div className="flex flex-col gap-4">
              <BrainDumpInput />
              <BrainDumpList />
            </div>
          )}
          {currentStep === 2 && <PrioritySelector />}
          {currentStep === 3 && <TimeTable />}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <StepContent />
    </AppProvider>
  );
}
