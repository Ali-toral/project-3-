import { useState, useEffect } from 'react';
import { Activity, LineDirection } from '../types';
import { Shape } from './Shapes';
import { SmallCharacter } from './Character';

interface ActivityRendererProps {
  activity: Activity;
  onAnswer: (correct: boolean) => void;
  showHint: boolean;
  answered: boolean;
  wasCorrect: boolean | null;
  attempts: number;
}

export function ActivityRenderer({ activity, onAnswer, showHint, answered, wasCorrect, attempts }: ActivityRendererProps) {
  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);
  const [selectedLine, setSelectedLine] = useState<LineDirection | null>(null);
  const [showFold, setShowFold] = useState(false);
  const [showLineOnShape, setShowLineOnShape] = useState(false);

  useEffect(() => {
    setSelectedOptions([]);
    setSelectedLine(null);
    setShowFold(false);
    setShowLineOnShape(false);
  }, [activity.id, attempts]);

  const isMultiSelect = Array.isArray(activity.correctAnswer);

  const handleOptionClick = (optionId: number) => {
    if (answered) return;

    if (isMultiSelect) {
      const newSelected = selectedOptions.includes(optionId)
        ? selectedOptions.filter(id => id !== optionId)
        : [...selectedOptions, optionId];
      setSelectedOptions(newSelected);
    } else {
      setSelectedOptions([optionId]);
      const option = activity.options?.find(o => o.id === optionId);
      if (option) {
        onAnswer(option.isCorrect);
      }
    }
  };

  const handleMultiSubmit = () => {
    if (answered || !isMultiSelect) return;
    const correctAnswers = activity.correctAnswer as number[];
    const isCorrect = correctAnswers.length === selectedOptions.length &&
      correctAnswers.every(a => selectedOptions.includes(a));
    onAnswer(isCorrect);
  };

  const handleLineSelect = (line: LineDirection) => {
    if (answered) return;
    setSelectedLine(line);
    setShowLineOnShape(true);
    const isCorrect = line === activity.correctLine;
    setTimeout(() => {
      onAnswer(isCorrect);
    }, 600);
  };

  const lineLabels: Record<LineDirection, string> = {
    'vertical': 'عمودی',
    'horizontal': 'افقی',
    'diagonal-left': 'مورب چپ',
    'diagonal-right': 'مورب راست',
  };

  const getOptionStyle = (optionId: number, isCorrect: boolean) => {
    const isSelected = selectedOptions.includes(optionId);
    if (answered) {
      if (isCorrect) return 'ring-4 ring-green-400 bg-green-50 scale-105';
      if (isSelected && !isCorrect) return 'ring-4 ring-red-300 bg-red-50 animate-shake';
      return 'opacity-50';
    }
    if (isSelected) return 'ring-4 ring-amber-400 bg-amber-50 scale-105';
    return 'hover:ring-2 hover:ring-amber-300 hover:bg-amber-50/50 active:scale-95';
  };

  const renderShapeDisplay = () => {
    if (!activity.shape) return null;

    const isMirrorType = activity.type === 'mirror-game' || activity.type === 'complete-shape';
    const showLine = showLineOnShape ? (selectedLine || null) : (activity.showSymmetryLine ? 'vertical' : null);

    if (isMirrorType) {
      return (
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <div className="rounded-2xl bg-white/60 p-4 shadow-inner sm:p-5">
            <Shape type={activity.shape} size={120} half="left" />
          </div>
          <div className="text-4xl sm:text-5xl">🪞</div>
          <div className="rounded-2xl border-3 border-dashed border-amber-300 bg-white/30 p-4 sm:p-5">
            {answered && wasCorrect ? (
              <Shape type={activity.shape} size={120} half="right" mirror />
            ) : (
              <div className="flex h-[120px] w-[120px] items-center justify-center text-5xl text-amber-300">
                ❓
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="relative flex items-center justify-center">
        {showFold && (
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div className="animate-fold">
              <Shape type={activity.shape} size={160} half="right" opacity={0.7} />
            </div>
          </div>
        )}
        <div className="rounded-2xl bg-white/60 p-5 shadow-inner sm:p-6">
          <Shape
            type={activity.shape}
            size={160}
            showLine={showLine}
          />
        </div>
      </div>
    );
  };

  const renderFoldButton = () => {
    if (activity.type !== 'select-line' && activity.type !== 'draw-line') return null;
    if (!answered) return null;
    if (!wasCorrect) return null;

    return (
      <button
        onClick={() => setShowFold(true)}
        className="mt-3 rounded-xl bg-amber-100 px-5 py-3 text-base font-medium text-amber-700 shadow-sm transition hover:bg-amber-200 active:scale-95 sm:text-lg"
      >
        ببین تا می‌شود!
      </button>
    );
  };

  return (
    <div className="flex w-full flex-col items-center gap-5 sm:gap-6">
      {/* Prompt */}
      <div className="animate-slide-in text-center px-2">
        <h2 className="text-xl font-bold text-gray-700 leading-relaxed sm:text-2xl md:text-3xl">
          {activity.prompt}
        </h2>
      </div>

      {/* Shape Display */}
      {renderShapeDisplay()}

      {/* Fold Button */}
      {renderFoldButton()}

      {/* Hint */}
      {showHint && (
        <SmallCharacter message={activity.hint} />
      )}

      {/* Line Selection */}
      {(activity.type === 'select-line' || activity.type === 'draw-line') && activity.lineOptions && (
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {activity.lineOptions.map((line) => {
            const isSelected = selectedLine === line;
            const isCorrectLine = line === activity.correctLine;
            let style = 'bg-white hover:bg-amber-50 hover:ring-2 hover:ring-amber-300 active:scale-95';
            if (answered) {
              if (isCorrectLine) style = 'bg-green-50 ring-4 ring-green-400 scale-105';
              else if (isSelected && !isCorrectLine) style = 'bg-red-50 ring-4 ring-red-300 animate-shake';
              else style = 'bg-white opacity-50';
            } else if (isSelected) {
              style = 'bg-amber-50 ring-4 ring-amber-400 scale-105';
            }

            return (
              <button
                key={line}
                onClick={() => handleLineSelect(line)}
                disabled={answered}
                className={`flex min-w-[110px] flex-col items-center gap-2 rounded-2xl px-4 py-4 shadow-md transition-all duration-200 sm:min-w-[130px] sm:px-5 sm:py-5 ${style}`}
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 relative">
                  <Shape
                    type={activity.shape || 'square'}
                    size={96}
                    showLine={line}
                    lineColor={isSelected ? '#f59e0b' : '#94a3b8'}
                  />
                </div>
                <span className="text-base font-medium text-gray-600 sm:text-lg">{lineLabels[line]}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Options */}
      {activity.options && activity.type !== 'select-line' && activity.type !== 'draw-line' && (
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {activity.options.map((option) => {
            const style = getOptionStyle(option.id, option.isCorrect);

            return (
              <button
                key={option.id}
                onClick={() => handleOptionClick(option.id)}
                disabled={answered && !isMultiSelect}
                className={`flex min-w-[100px] flex-col items-center gap-2 rounded-2xl bg-white px-4 py-4 shadow-md transition-all duration-200 sm:min-w-[120px] sm:px-5 sm:py-5 ${style}`}
              >
                {option.shape && (
                  <Shape type={option.shape} size={80} />
                )}
                {option.emoji && !option.shape && (
                  <span className="text-4xl sm:text-5xl">{option.emoji}</span>
                )}
                {option.label && (
                  <span className="text-base font-medium text-gray-600 sm:text-lg">{option.label}</span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Multi-select submit button */}
      {isMultiSelect && !answered && selectedOptions.length > 0 && (
        <button
          onClick={handleMultiSubmit}
          className="mt-2 rounded-2xl bg-gradient-to-l from-amber-500 to-orange-500 px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:shadow-xl active:scale-95 sm:px-10 sm:text-xl"
        >
          تأیید
        </button>
      )}
    </div>
  );
}
