import { useState, useEffect } from 'react';
import { Shape } from './Shapes';
import { Character } from './Character';

interface TutorialProps {
  onComplete: () => void;
}

const tutorialSteps = [
  {
    id: 1,
    character: { mood: 'happy' as const, message: 'سلام! من سنجابک هستم! بیا با هم تقارن یاد بگیریم!' },
    content: 'welcome',
  },
  {
    id: 2,
    character: { mood: 'thinking' as const, message: 'به این مربع نگاه کن!' },
    content: 'square-show',
  },
  {
    id: 3,
    character: { mood: 'excited' as const, message: 'یک خط وسطش می‌کشیم!' },
    content: 'square-line',
  },
  {
    id: 4,
    character: { mood: 'celebrating' as const, message: 'دو طرف مثل هم شدند!' },
    content: 'square-split',
  },
  {
    id: 5,
    character: { mood: 'happy' as const, message: 'حالا ببین! شکل تا می‌شود...' },
    content: 'fold',
  },
  {
    id: 6,
    character: { mood: 'excited' as const, message: 'دو طرف روی هم افتادند! این خط، خط تقارن است!' },
    content: 'fold-result',
  },
  {
    id: 7,
    character: { mood: 'happy' as const, message: 'حالا پروانه را ببین!' },
    content: 'butterfly',
  },
  {
    id: 8,
    character: { mood: 'celebrating' as const, message: 'پروانه هم خط تقارن دارد! دو بالش مثل هم هستند!' },
    content: 'butterfly-line',
  },
  {
    id: 9,
    character: { mood: 'excited' as const, message: 'حالا بازی کنیم!' },
    content: 'ready',
  },
];

export function Tutorial({ onComplete }: TutorialProps) {
  const [step, setStep] = useState(0);
  const [showFold, setShowFold] = useState(false);

  const current = tutorialSteps[step];

  useEffect(() => {
    if (current.content === 'fold') {
      const timer = setTimeout(() => setShowFold(true), 800);
      return () => clearTimeout(timer);
    } else {
      setShowFold(false);
    }
  }, [step, current.content]);

  const nextStep = () => {
    if (step < tutorialSteps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const renderContent = () => {
    switch (current.content) {
      case 'welcome':
        return (
          <div className="flex flex-col items-center gap-6">
            <div className="text-8xl animate-float sm:text-9xl">🐿️</div>
            <h1 className="text-3xl font-bold text-amber-600 sm:text-4xl">ماجراجویی خط تقارن</h1>
          </div>
        );
      case 'square-show':
        return (
          <div className="animate-bounce-in flex items-center justify-center">
            <div className="rounded-2xl bg-white/60 p-6 shadow-inner sm:p-8">
              <Shape type="square" size={180} />
            </div>
          </div>
        );
      case 'square-line':
        return (
          <div className="animate-slide-in flex items-center justify-center">
            <div className="rounded-2xl bg-white/60 p-6 shadow-inner sm:p-8">
              <Shape type="square" size={180} showLine="vertical" lineColor="#ef4444" />
            </div>
          </div>
        );
      case 'square-split':
        return (
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <div className="animate-slide-in rounded-2xl bg-blue-50/80 p-4 shadow-inner sm:p-5">
              <Shape type="square" size={110} half="left" />
            </div>
            <div className="text-4xl animate-pulse-soft sm:text-5xl">=</div>
            <div className="animate-slide-in rounded-2xl bg-blue-50/80 p-4 shadow-inner sm:p-5" style={{ animationDelay: '0.2s' }}>
              <Shape type="square" size={110} half="right" mirror />
            </div>
          </div>
        );
      case 'fold':
        return (
          <div className="relative flex items-center justify-center">
            <div className="rounded-2xl bg-white/60 p-6 shadow-inner sm:p-8">
              <Shape type="square" size={180} showLine="vertical" />
            </div>
            {showFold && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-fold rounded-2xl bg-white/40 p-6 sm:p-8">
                  <Shape type="square" size={180} half="right" opacity={0.7} />
                </div>
              </div>
            )}
          </div>
        );
      case 'fold-result':
        return (
          <div className="flex flex-col items-center gap-4">
            <div className="animate-bounce-in rounded-2xl bg-green-50/80 p-6 shadow-inner sm:p-8">
              <Shape type="square" size={180} showLine="vertical" lineColor="#22c55e" />
            </div>
            <div className="text-2xl font-bold text-green-500 animate-pulse-soft sm:text-3xl">✨ خط تقارن! ✨</div>
          </div>
        );
      case 'butterfly':
        return (
          <div className="animate-bounce-in flex items-center justify-center">
            <div className="rounded-2xl bg-white/60 p-6 shadow-inner sm:p-8">
              <Shape type="butterfly" size={200} />
            </div>
          </div>
        );
      case 'butterfly-line':
        return (
          <div className="flex flex-col items-center gap-4">
            <div className="animate-slide-in rounded-2xl bg-white/60 p-6 shadow-inner sm:p-8">
              <Shape type="butterfly" size={200} showLine="vertical" lineColor="#22c55e" />
            </div>
            <div className="text-2xl font-bold text-green-500 animate-pulse-soft sm:text-3xl">✨ خط تقارن! ✨</div>
          </div>
        );
      case 'ready':
        return (
          <div className="flex flex-col items-center gap-6">
            <div className="text-7xl animate-float sm:text-8xl">🚀</div>
            <h2 className="text-2xl font-bold text-purple-600 sm:text-3xl">آماده‌ای؟</h2>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-between bg-gradient-to-b from-amber-50 via-purple-50 to-pink-50 px-4 py-6">
      {/* Skip button - more visible */}
      <div className="w-full flex justify-start">
        <button
          onClick={onComplete}
          className="rounded-xl bg-white/90 px-5 py-3 text-base font-medium text-gray-500 shadow-md transition hover:bg-white hover:text-gray-700 active:scale-95 sm:text-lg"
        >
          رد کردن آموزش ⏭️
        </button>
      </div>

      {/* Progress dots */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        {tutorialSteps.map((_, i) => (
          <div
            key={i}
            className={`h-3 rounded-full transition-all duration-300 sm:h-4 ${
              i === step ? 'w-8 bg-amber-500 sm:w-10' : i < step ? 'w-3 bg-amber-300 sm:w-4' : 'w-3 bg-amber-200 sm:w-4'
            }`}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col items-center justify-center gap-6 sm:gap-8">
        {renderContent()}
        <Character mood={current.character.mood} message={current.character.message} size="small" />
      </div>

      {/* Navigation */}
      <div className="flex w-full max-w-md items-center justify-between gap-4">
        <button
          onClick={prevStep}
          disabled={step === 0}
          className="rounded-2xl bg-white/80 px-6 py-4 text-base font-medium text-gray-500 shadow-md transition hover:bg-white disabled:opacity-30 active:scale-95 sm:px-8 sm:text-lg"
        >
          قبلی
        </button>

        {step < tutorialSteps.length - 1 ? (
          <button
            onClick={nextStep}
            className="rounded-2xl bg-gradient-to-l from-amber-500 to-orange-500 px-8 py-4 text-base font-bold text-white shadow-lg transition hover:shadow-xl active:scale-95 sm:px-10 sm:text-lg"
          >
            بعدی
          </button>
        ) : (
          <button
            onClick={onComplete}
            className="animate-pulse-soft rounded-2xl bg-gradient-to-l from-green-500 to-emerald-500 px-8 py-4 text-base font-bold text-white shadow-lg transition hover:shadow-xl active:scale-95 sm:px-10 sm:text-lg"
          >
            شروع بازی! 🚀
          </button>
        )}
      </div>
    </div>
  );
}
