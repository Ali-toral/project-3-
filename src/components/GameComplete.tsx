import { useEffect, useState } from 'react';
import { Confetti } from './Confetti';

interface GameCompleteProps {
  totalScore: number;
  maxCombo: number;
  totalCorrect: number;
  onHome: () => void;
  onRestart: () => void;
}

export function GameComplete({ totalScore, maxCombo, totalCorrect, onHome, onRestart }: GameCompleteProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-amber-100 via-purple-50 to-indigo-100 px-4 py-8">
      <Confetti active={showConfetti} />

      <div className="flex flex-col items-center gap-5 sm:gap-6">
        {/* Trophy */}
        <div className="animate-bounce-in text-8xl sm:text-9xl">🏆</div>

        {/* Title */}
        <div className="text-center">
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-l from-amber-500 to-orange-500 sm:text-5xl">
            آفرین قهرمان!
          </h1>
          <p className="mt-3 text-xl text-gray-500 sm:text-2xl">
            همه مرحله‌ها را تمام کردی!
          </p>
        </div>

        {/* Stars display */}
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className="animate-star-pop text-5xl sm:text-6xl"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              ⭐
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          <div className="flex flex-col items-center rounded-2xl bg-white/80 px-5 py-4 shadow-sm sm:px-7">
            <span className="text-3xl sm:text-4xl">⭐</span>
            <span className="text-2xl font-bold text-amber-600 sm:text-3xl">{totalScore}</span>
            <span className="text-base text-gray-500 sm:text-lg">امتیاز</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl bg-white/80 px-5 py-4 shadow-sm sm:px-7">
            <span className="text-3xl sm:text-4xl">🔥</span>
            <span className="text-2xl font-bold text-orange-500 sm:text-3xl">{maxCombo}</span>
            <span className="text-base text-gray-500 sm:text-lg">بهترین زنجیره</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl bg-white/80 px-5 py-4 shadow-sm sm:px-7">
            <span className="text-3xl sm:text-4xl">✅</span>
            <span className="text-2xl font-bold text-green-600 sm:text-3xl">{totalCorrect}</span>
            <span className="text-base text-gray-500 sm:text-lg">پاسخ درست</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl bg-white/80 px-5 py-4 shadow-sm sm:px-7">
            <span className="text-3xl sm:text-4xl">🏆</span>
            <span className="text-2xl font-bold text-purple-600 sm:text-3xl">8</span>
            <span className="text-base text-gray-500 sm:text-lg">مرحله</span>
          </div>
        </div>

        {/* Encouraging message */}
        <div className="flex items-center gap-3 rounded-2xl bg-white/80 px-6 py-4 shadow-sm">
          <span className="text-4xl">🐿️</span>
          <span className="text-xl font-medium text-gray-600 sm:text-2xl">
            امروز خیلی خوب پیش رفتی!
          </span>
        </div>

        {/* Buttons */}
        <div className="flex flex-col items-center gap-4 sm:gap-5">
          <button
            onClick={onRestart}
            className="w-72 rounded-2xl bg-gradient-to-l from-amber-500 to-orange-500 px-8 py-5 text-xl font-bold text-white shadow-xl transition hover:shadow-2xl hover:scale-105 active:scale-95 sm:w-80 sm:text-2xl"
          >
            بازی دوباره
          </button>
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
