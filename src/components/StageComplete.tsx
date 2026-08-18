import { useEffect, useState } from 'react';
import { Confetti } from './Confetti';

interface StageCompleteProps {
  stageNumber: number;
  totalStages: number;
  stageTitle: string;
  stageEmoji: string;
  score: number;
  onNext: () => void;
  onHome: () => void;
}

export function StageComplete({ stageNumber, totalStages, stageTitle, stageEmoji, score, onNext, onHome }: StageCompleteProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-amber-50 via-purple-50 to-pink-50 px-4 py-8">
      <Confetti active={showConfetti} />
      
      <div className="flex flex-col items-center gap-6 sm:gap-8">
        {/* Celebration */}
        <div className="animate-bounce-in text-7xl sm:text-8xl">🎉</div>
        
        <div className="text-center">
          <h1 className="text-3xl font-black text-amber-600 sm:text-4xl">مرحله تمام شد!</h1>
          <p className="mt-3 text-xl text-gray-500 sm:text-2xl">
            {stageEmoji} {stageTitle}
          </p>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-2 sm:gap-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className="animate-star-pop text-4xl sm:text-5xl"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {i <= Math.min(5, Math.ceil(score / 2)) ? '⭐' : '☆'}
            </span>
          ))}
        </div>

        {/* Score */}
        <div className="rounded-2xl bg-white/80 px-8 py-4 shadow-sm">
          <div className="flex items-center gap-3 text-2xl font-bold text-amber-600 sm:text-3xl">
            <span>⭐</span>
            <span>{score} امتیاز</span>
          </div>
        </div>

        {/* Encouraging message */}
        <div className="flex items-center gap-3 rounded-2xl bg-white/80 px-5 py-4 shadow-sm">
          <span className="text-4xl">🐿️</span>
          <span className="text-xl font-medium text-gray-600 sm:text-2xl">تو خیلی خوب بودی!</span>
        </div>

        {/* Buttons */}
        <div className="flex flex-col items-center gap-4 sm:gap-5">
          {stageNumber < totalStages ? (
            <button
              onClick={onNext}
              className="w-72 rounded-2xl bg-gradient-to-l from-amber-500 to-orange-500 px-8 py-5 text-xl font-bold text-white shadow-xl transition hover:shadow-2xl hover:scale-105 active:scale-95 sm:w-80 sm:text-2xl"
            >
              مرحله بعد
            </button>
          ) : (
            <button
              onClick={onNext}
              className="w-72 rounded-2xl bg-gradient-to-l from-green-500 to-emerald-500 px-8 py-5 text-xl font-bold text-white shadow-xl transition hover:shadow-2xl hover:scale-105 active:scale-95 sm:w-80 sm:text-2xl"
            >
              پایان بازی
            </button>
          )}
          
          <button
            onClick={onHome}
            className="w-72 rounded-2xl bg-white/80 px-8 py-4 text-lg font-medium text-gray-500 shadow-md transition hover:bg-white active:scale-95 sm:w-80 sm:text-xl"
          >
            صفحه اصلی
          </button>
        </div>
      </div>
    </div>
  );
}
