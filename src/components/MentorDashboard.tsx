import { GameState, StageResult } from '../types';
import { stages } from '../gameData';

interface MentorDashboardProps {
  gameState: GameState;
  onBack: () => void;
}

export function MentorDashboard({ gameState, onBack }: MentorDashboardProps) {
  const { stageResults, totalCorrect, totalAttempted, maxCombo } = gameState;

  const overallCorrectPercent = totalAttempted > 0 
    ? Math.round((totalCorrect / totalAttempted) * 100) 
    : 0;

  const getStageResult = (stageId: number): StageResult | undefined => {
    return stageResults.find(r => r.stageId === stageId);
  };

  const getDifficultyLabel = (diff: number) => {
    switch (diff) {
      case 1: return 'آسان';
      case 2: return 'متوسط';
      case 3: return 'دشوار';
      case 4: return 'چالشی';
      default: return 'نامشخص';
    }
  };

  const getDifficultyColor = (diff: number) => {
    switch (diff) {
      case 1: return 'bg-green-100 text-green-700';
      case 2: return 'bg-blue-100 text-blue-700';
      case 3: return 'bg-orange-100 text-orange-700';
      case 4: return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPerformanceLevel = (percent: number) => {
    if (percent >= 90) return { label: 'عالی', color: 'text-green-600', emoji: '🌟' };
    if (percent >= 70) return { label: 'خوب', color: 'text-blue-600', emoji: '👍' };
    if (percent >= 50) return { label: 'قابل قبول', color: 'text-amber-600', emoji: '📈' };
    return { label: 'نیاز به تمرین', color: 'text-red-600', emoji: '💪' };
  };

  const performance = getPerformanceLevel(overallCorrectPercent);

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-slate-50 via-blue-50 to-indigo-50 px-4 py-6">
      <div className="mx-auto w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="rounded-xl bg-white/80 px-5 py-3 text-base font-medium text-gray-500 shadow-sm transition hover:bg-white active:scale-95"
          >
            برگشت
          </button>
          <h1 className="text-2xl font-bold text-indigo-700 sm:text-3xl">📊 کارنامه مربی</h1>
          <div className="w-20" />
        </div>

        {/* Overall Stats */}
        <div className="mb-6 rounded-2xl bg-white/90 p-5 shadow-md sm:p-6">
          <h2 className="text-xl font-bold text-gray-700 mb-4 sm:text-2xl">خلاصه عملکرد</h2>
          
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="flex flex-col items-center rounded-xl bg-green-50 p-4">
              <span className="text-2xl sm:text-3xl">✅</span>
              <span className="text-2xl font-bold text-green-600 sm:text-3xl">{totalCorrect}</span>
              <span className="text-sm text-gray-500 sm:text-base">پاسخ درست</span>
            </div>
            <div className="flex flex-col items-center rounded-xl bg-red-50 p-4">
              <span className="text-2xl sm:text-3xl">❌</span>
              <span className="text-2xl font-bold text-red-500 sm:text-3xl">{totalAttempted - totalCorrect}</span>
              <span className="text-sm text-gray-500 sm:text-base">پاسخ نادرست</span>
            </div>
            <div className="flex flex-col items-center rounded-xl bg-blue-50 p-4">
              <span className="text-2xl sm:text-3xl">📝</span>
              <span className="text-2xl font-bold text-blue-600 sm:text-3xl">{totalAttempted}</span>
              <span className="text-sm text-gray-500 sm:text-base">کل تلاش‌ها</span>
            </div>
            <div className="flex flex-col items-center rounded-xl bg-amber-50 p-4">
              <span className="text-2xl sm:text-3xl">🔥</span>
              <span className="text-2xl font-bold text-amber-600 sm:text-3xl">{maxCombo}</span>
              <span className="text-sm text-gray-500 sm:text-base">بهترین زنجیره</span>
            </div>
          </div>

          {/* Overall percentage */}
          <div className="mt-5 rounded-xl bg-gradient-to-l from-indigo-100 to-purple-100 p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-lg font-bold text-gray-700 sm:text-xl">درصد موفقیت کل</span>
              <span className={`text-2xl font-black ${performance.color} sm:text-3xl`}>
                {performance.emoji} {overallCorrectPercent}%
              </span>
            </div>
            <div className="h-4 w-full overflow-hidden rounded-full bg-gray-200 sm:h-5">
              <div
                className="h-full rounded-full bg-gradient-to-l from-green-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${overallCorrectPercent}%` }}
              />
            </div>
            <div className="mt-2 text-center">
              <span className={`text-lg font-bold ${performance.color} sm:text-xl`}>
                {performance.label}
              </span>
            </div>
          </div>
        </div>

        {/* Stage by Stage Results */}
        <div className="rounded-2xl bg-white/90 p-5 shadow-md sm:p-6">
          <h2 className="text-xl font-bold text-gray-700 mb-4 sm:text-2xl">جزئیات مراحل</h2>
          
          <div className="space-y-3 sm:space-y-4">
            {stages.map((stage) => {
              const result = getStageResult(stage.id);
              const correct = result?.correct || 0;
              const total = result?.total || 0;
              const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
              const completed = result?.completed || false;

              return (
                <div
                  key={stage.id}
                  className={`rounded-xl border-2 p-4 sm:p-5 ${
                    completed 
                      ? 'border-green-200 bg-green-50/50' 
                      : 'border-gray-200 bg-gray-50/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="text-2xl sm:text-3xl">{stage.emoji}</span>
                      <div>
                        <h3 className="text-base font-bold text-gray-700 sm:text-lg">{stage.title}</h3>
                        <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${getDifficultyColor(stage.difficulty)}`}>
                          {getDifficultyLabel(stage.difficulty)}
                        </span>
                      </div>
                    </div>
                    {completed ? (
                      <span className="text-xl text-green-500 sm:text-2xl">✅</span>
                    ) : (
                      <span className="text-xl text-gray-300 sm:text-2xl">⏳</span>
                    )}
                  </div>

                  {total > 0 ? (
                    <>
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-1 sm:text-base">
                        <span>درست: {correct} از {total}</span>
                        <span className={`font-bold ${percent >= 70 ? 'text-green-600' : percent >= 50 ? 'text-amber-600' : 'text-red-500'}`}>
                          {percent}%
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200 sm:h-3">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            percent >= 70 ? 'bg-green-500' : percent >= 50 ? 'bg-amber-500' : 'bg-red-400'
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-gray-400 sm:text-base">هنوز شروع نشده</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-6 rounded-2xl bg-amber-50 p-5 shadow-md sm:p-6">
          <h2 className="text-xl font-bold text-amber-700 mb-3 sm:text-2xl">💡 پیشنهادات</h2>
          <ul className="space-y-2 text-base text-amber-800 sm:text-lg">
            {overallCorrectPercent < 50 && (
              <li>• مراحل اولیه را دوباره تمرین کنید</li>
            )}
            {overallCorrectPercent >= 50 && overallCorrectPercent < 70 && (
              <li>• روی مراحلی که درصد پایین دارند تمرکز کنید</li>
            )}
            {overallCorrectPercent >= 70 && (
              <li>• عملکرد خوبی دارید! به مراحل چالشی بروید</li>
            )}
            {maxCombo < 3 && (
              <li>• تلاش کنید پاسخ‌های متوالی درست بدهید</li>
            )}
            <li>• از بخش راهنما برای یادآوری مفاهیم استفاده کنید</li>
          </ul>
        </div>

        {/* Back Button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={onBack}
            className="rounded-2xl bg-gradient-to-l from-indigo-500 to-purple-500 px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:shadow-xl active:scale-95 sm:text-xl"
          >
            برگشت به بازی
          </button>
        </div>
      </div>
    </div>
  );
}
