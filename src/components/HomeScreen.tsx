import { Shape } from './Shapes';

interface HomeScreenProps {
  onStart: () => void;
  onHelp: () => void;
  onMentor: () => void;
  onToggleSound: () => void;
  soundOn: boolean;
  totalStars: number;
}

export function HomeScreen({ onStart, onHelp, onMentor, onToggleSound, soundOn, totalStars }: HomeScreenProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-amber-50 via-purple-50 to-pink-100 px-4 py-8">
      {/* Decorative shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-10 right-10 animate-float" style={{ animationDelay: '0s' }}>
          <Shape type="star" size={60} color="#f59e0b" />
        </div>
        <div className="absolute top-20 left-16 animate-float" style={{ animationDelay: '0.5s' }}>
          <Shape type="heart" size={50} color="#ef4444" />
        </div>
        <div className="absolute bottom-20 right-20 animate-float" style={{ animationDelay: '1s' }}>
          <Shape type="circle" size={45} color="#6366f1" />
        </div>
        <div className="absolute bottom-32 left-10 animate-float" style={{ animationDelay: '1.5s' }}>
          <Shape type="butterfly" size={70} color="#a855f7" />
        </div>
        <div className="absolute top-1/3 left-1/4 animate-float" style={{ animationDelay: '2s' }}>
          <Shape type="diamond" size={40} color="#06b6d4" />
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-6 sm:gap-8">
        {/* Logo / Title area */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="animate-float text-8xl sm:text-9xl">🐿️</div>
            <div className="absolute -bottom-1 -right-2 text-3xl animate-pulse-soft sm:text-4xl">✨</div>
          </div>
          <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-l from-amber-600 to-orange-500 sm:text-4xl md:text-5xl">
            ماجراجویی خط تقارن
          </h1>
          <p className="text-lg text-gray-600 font-medium sm:text-xl">بیا با سنجابک تقارن یاد بگیریم!</p>
        </div>

        {/* Symmetry demo */}
        <div className="flex items-center gap-3 rounded-2xl bg-white/60 px-6 py-4 shadow-sm backdrop-blur-sm sm:gap-4 sm:px-8 sm:py-5">
          <Shape type="butterfly" size={90} half="left" />
          <div className="h-20 w-1 bg-red-400 rounded-full sm:h-24" />
          <Shape type="butterfly" size={90} half="right" mirror />
        </div>

        {/* Stars display */}
        {totalStars > 0 && (
          <div className="flex items-center gap-2 rounded-full bg-amber-100 px-5 py-2 shadow-sm sm:px-6 sm:py-3">
            <span className="text-2xl sm:text-3xl">⭐</span>
            <span className="text-xl font-bold text-amber-700 sm:text-2xl">{totalStars} ستاره</span>
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-col items-center gap-4 sm:gap-5">
          <button
            onClick={onStart}
            className="group w-72 rounded-2xl bg-gradient-to-l from-amber-500 to-orange-500 px-8 py-5 text-xl font-bold text-white shadow-xl transition-all duration-200 hover:shadow-2xl hover:scale-105 active:scale-95 sm:w-80 sm:text-2xl"
          >
            <span className="flex items-center justify-center gap-3">
              🎮 شروع بازی
            </span>
          </button>

          <button
            onClick={onHelp}
            className="w-72 rounded-2xl bg-white/90 px-8 py-4 text-lg font-medium text-gray-600 shadow-md transition hover:bg-white hover:shadow-lg active:scale-95 sm:w-80 sm:text-xl"
          >
            <span className="flex items-center justify-center gap-2">
              💡 راهنما
            </span>
          </button>

          <button
            onClick={onMentor}
            className="w-72 rounded-2xl bg-white/90 px-8 py-4 text-lg font-medium text-gray-600 shadow-md transition hover:bg-white hover:shadow-lg active:scale-95 sm:w-80 sm:text-xl"
          >
            <span className="flex items-center justify-center gap-2">
              📊 کارنامه مربی
            </span>
          </button>

          <button
            onClick={onToggleSound}
            className="w-72 rounded-2xl bg-white/90 px-8 py-4 text-lg font-medium text-gray-600 shadow-md transition hover:bg-white hover:shadow-lg active:scale-95 sm:w-80 sm:text-xl"
          >
            <span className="flex items-center justify-center gap-2">
              {soundOn ? '🔊 صدا روشن است' : '🔇 صدا خاموش است'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
