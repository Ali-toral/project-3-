import { Shape } from './Shapes';

interface HelpScreenProps {
  onBack: () => void;
}

export function HelpScreen({ onBack }: HelpScreenProps) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-gradient-to-b from-amber-50 via-purple-50 to-pink-50 px-4 py-6">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="rounded-xl bg-white/80 px-5 py-3 text-base font-medium text-gray-500 shadow-sm transition hover:bg-white active:scale-95 sm:text-lg"
          >
            برگشت
          </button>
          <h1 className="text-2xl font-bold text-amber-600 sm:text-3xl">💡 راهنما</h1>
          <div className="w-20" />
        </div>

        {/* Content */}
        <div className="space-y-4 sm:space-y-5">
          {/* What is symmetry */}
          <div className="rounded-2xl bg-white/90 p-5 shadow-sm sm:p-6">
            <h2 className="text-xl font-bold text-gray-700 mb-4 sm:text-2xl">خط تقارن چیست؟</h2>
            <div className="flex items-center justify-center gap-4 mb-4">
              <Shape type="heart" size={100} showLine="vertical" lineColor="#ef4444" />
            </div>
            <p className="text-lg text-gray-600 leading-relaxed sm:text-xl">
              خطی که شکل را به دو نیمه مثل هم تقسیم کند.
            </p>
            <p className="text-lg text-gray-500 mt-2 sm:text-xl">
              مثل آینه! دو طرف مثل هم هستند.
            </p>
          </div>

          {/* How to play */}
          <div className="rounded-2xl bg-white/90 p-5 shadow-sm sm:p-6">
            <h2 className="text-xl font-bold text-gray-700 mb-4 sm:text-2xl">چطور بازی کنیم؟</h2>
            <div className="space-y-3 text-lg text-gray-600 sm:text-xl">
              <div className="flex items-start gap-3">
                <span className="text-2xl">👀</span>
                <span>به شکل نگاه کن.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🖐️</span>
                <span>گزینه درست را لمس کن.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <span>اگر گیر کردی، دکمه راهنما را بزن.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🔄</span>
                <span>می‌توانی دوباره تلاش کنی!</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">⭐</span>
                <span>هر پاسخ درست ستاره دارد!</span>
              </div>
            </div>
          </div>

          {/* Squirrel says */}
          <div className="rounded-2xl bg-amber-50 p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-4xl">🐿️</span>
              <h2 className="text-xl font-bold text-amber-700 sm:text-2xl">سنجابک می‌گوید:</h2>
            </div>
            <p className="text-lg text-amber-800 sm:text-xl">
              نگران نباش! اشتباه کردن عیب نیست. هر بار که تلاش می‌کنی، بهتر می‌شوی!
            </p>
          </div>

          {/* Examples */}
          <div className="rounded-2xl bg-white/90 p-5 shadow-sm sm:p-6">
            <h2 className="text-xl font-bold text-gray-700 mb-4 sm:text-2xl">شکل‌های متقارن</h2>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              <div className="flex flex-col items-center gap-2">
                <Shape type="square" size={60} />
                <span className="text-base text-gray-500 sm:text-lg">مربع ✅</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Shape type="heart" size={60} />
                <span className="text-base text-gray-500 sm:text-lg">قلب ✅</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Shape type="butterfly" size={60} />
                <span className="text-base text-gray-500 sm:text-lg">پروانه ✅</span>
              </div>
            </div>
            <h3 className="text-lg font-bold text-gray-600 mt-5 mb-3 sm:text-xl">شکل‌های نامتقارن</h3>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              <div className="flex flex-col items-center gap-2">
                <Shape type="blob1" size={60} />
                <span className="text-base text-gray-500 sm:text-lg">نامنظم ❌</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Shape type="lightning" size={60} />
                <span className="text-base text-gray-500 sm:text-lg">رعد ❌</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Shape type="moon" size={60} />
                <span className="text-base text-gray-500 sm:text-lg">ماه ❌</span>
              </div>
            </div>
          </div>
        </div>

        {/* Back button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={onBack}
            className="rounded-2xl bg-gradient-to-l from-amber-500 to-orange-500 px-10 py-4 text-xl font-bold text-white shadow-lg transition hover:shadow-xl active:scale-95"
          >
            فهمیدم! بزن بریم!
          </button>
        </div>
      </div>
    </div>
  );
}
