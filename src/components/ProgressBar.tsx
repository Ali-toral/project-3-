interface ProgressBarProps {
  currentStage: number;
  totalStages: number;
  currentActivity: number;
  totalActivities: number;
  score: number;
  combo: number;
}

export function ProgressBar({ currentStage, totalStages, currentActivity, totalActivities, score, combo }: ProgressBarProps) {
  const stageProgress = ((currentActivity) / totalActivities) * 100;

  return (
    <div className="w-full rounded-2xl bg-white/80 px-4 py-3 shadow-sm backdrop-blur-sm sm:px-5 sm:py-4">
      <div className="flex items-center justify-between gap-2 text-base sm:text-lg">
        <div className="flex items-center gap-2 font-bold text-amber-600">
          <span>📍</span>
          <span>مرحله {currentStage} از {totalStages}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 font-bold text-amber-500">
            <span>⭐</span>
            <span>{score}</span>
          </div>
          {combo >= 3 && (
            <div className="animate-pulse-soft flex items-center gap-1 font-bold text-orange-500">
              <span>🔥</span>
              <span>{combo}</span>
            </div>
          )}
        </div>
      </div>
      <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-amber-100 sm:h-4">
        <div
          className="h-full rounded-full bg-gradient-to-l from-amber-500 to-orange-500 transition-all duration-500 ease-out"
          style={{ width: `${Math.min(stageProgress, 100)}%` }}
        />
      </div>
    </div>
  );
}
