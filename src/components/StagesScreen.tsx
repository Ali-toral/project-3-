import { stages } from '../gameData';
import { StageResult } from '../types';

interface StagesScreenProps {
  stageResults: StageResult[];
  onSelectStage: (stageIndex: number) => void;
  onBack: () => void;
}

export function StagesScreen({ stageResults, onSelectStage, onBack }: StagesScreenProps) {
  const getStageResult = (stageId: number): StageResult | undefined => {
    return stageResults.find(r => r.stageId === stageId);
  };

  const isStageUnlocked = (stageIndex: number): boolean => {
    if (stageIndex === 0) return true;
    const prevResult = getStageResult(stageIndex);
    return prevResult?.completed || false;
  };

  const getDifficultyLabel = (diff: number) => {
    switch (diff) {
      case 1: return 'آسان';
      case 2: return 'متوسط';
      case 3: return 'دشوار';
      case 4: return 'چالشی';
      default: return '';
    }
  };

  const getDifficultyStars = (diff: number) => {
    return '⭐'.repeat(diff);
  };

  const getDifficultyColor = (diff: number) => {
    switch (diff) {
      case 1: return 'bg-green-100 text-green-700 border-green-300';
      case 2: return 'bg-blue-100 text-blue-700 border-blue-300';
      case 3: return 'bg-orange-100 text-orange-700 border-orange-300';
      case 4: return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50 px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="rounded-xl bg-white/80 px-5 py-3 text-base font-medium text-gray-500 shadow-sm transition hover:bg-white active:scale-95 sm:text-lg"
        >
          برگشت
        </button>
        <h1 className="text-2xl font-bold text-purple-700 sm:text-3xl">🎮 انتخاب مرحله</h1>
        <div className="w-20" />
      </div>

      {/* Stages Grid */}
      <div className="flex-1">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {stages.map((stage, index) => {
            const result = getStageResult(stage.id);
            const completed = result?.completed || false;
            const unlocked = isStageUnlocked(index) || completed || index === 0;
            const percent = result && result.total > 0 
              ? Math.round((result.correct / result.total) * 100) 
              : 0;

            return (
              <button
                key={stage.id}
                onClick={() => unlocked && onSelectStage(index)}
                disabled={!unlocked}
                className={`relative flex flex-col items-center gap-3 rounded-2xl border-2 p-5 shadow-md transition-all duration-200 sm:p-6 ${
                  unlocked
                    ? completed
                      ? 'border-green-300 bg-green-50 hover:shadow-lg hover:scale-102 active:scale-98'
                      : 'border-purple-300 bg-white hover:shadow-lg hover:scale-102 active:scale-98'
                    : 'border-gray-200 bg-gray-100 opacity-60 cursor-not-allowed'
                }`}
              >
                {/* Stage number badge */}
                <div className={`absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold shadow-sm sm:h-12 sm:w-12 sm:text-xl ${
                  completed ? 'bg-green-500 text-white' : unlocked ? 'bg-purple-500 text-white' : 'bg-gray-300 text-gray-500'
                }`}>
                  {stage.id}
                </div>

                {/* Emoji */}
                <span className="text-5xl sm:text-6xl">{stage.emoji}</span>

                {/* Title */}
                <h2 className="text-xl font-bold text-gray-700 sm:text-2xl">{stage.title}</h2>

                {/* Difficulty */}
                <div className={`rounded-full border px-3 py-1 text-sm font-medium sm:px-4 sm:text-base ${getDifficultyColor(stage.difficulty)}`}>
                  {getDifficultyLabel(stage.difficulty)} {getDifficultyStars(stage.difficulty)}
                </div>

                {/* Progress or status */}
                {completed ? (
                  <div className="flex items-center gap-2 text-green-600">
                    <span className="text-xl sm:text-2xl">✅</span>
                    <span className="text-base font-medium sm:text-lg">{percent}% موفقیت</span>
                  </div>
                ) : unlocked ? (
                  <span className="text-base font-medium text-purple-500 sm:text-lg">شروع کنید!</span>
                ) : (
                  <div className="flex items-center gap-2 text-gray-400">
                    <span className="text-xl sm:text-2xl">🔒</span>
                    <span className="text-base sm:text-lg">قفل شده</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Info text */}
      <div className="mt-6 text-center">
        <p className="text-base text-gray-500 sm:text-lg">
          هر مرحله را کامل کنید تا مرحله بعدی باز شود! 🔓
        </p>
      </div>
    </div>
  );
}
