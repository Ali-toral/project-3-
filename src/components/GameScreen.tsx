import { useState, useEffect, useCallback } from 'react';
import { GameState } from '../types';
import { stages, getRandomEncouragement, encouragements } from '../gameData';
import { ProgressBar } from './ProgressBar';
import { ActivityRenderer } from './ActivityRenderer';
import { Character } from './Character';
import { StarBurst } from './Confetti';
import { playCorrectSound, playWrongSound, playComboSound, playStageCompleteSound, playClickSound, playHintSound } from '../sounds';

interface GameScreenProps {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export function GameScreen({ gameState, setGameState }: GameScreenProps) {
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  const [showStars, setShowStars] = useState(false);
  const [characterMood, setCharacterMood] = useState<'happy' | 'excited' | 'thinking' | 'encouraging' | 'celebrating'>('happy');

  const currentStage = stages[gameState.currentStage];
  const currentActivity = currentStage?.activities[gameState.currentActivity];

  const resetFeedback = useCallback(() => {
    setFeedbackMessage('');
    setShowStars(false);
    setCharacterMood('happy');
  }, []);

  useEffect(() => {
    resetFeedback();
  }, [gameState.currentStage, gameState.currentActivity, resetFeedback]);

  if (!currentStage || !currentActivity) return null;

  const totalActivities = currentStage.activities.length;

  const updateStageResult = (correct: boolean) => {
    setGameState(prev => {
      const existingIndex = prev.stageResults.findIndex(r => r.stageId === currentStage.id);
      const existingResult = existingIndex >= 0 ? prev.stageResults[existingIndex] : null;
      
      const newResult = {
        stageId: currentStage.id,
        correct: (existingResult?.correct || 0) + (correct ? 1 : 0),
        wrong: (existingResult?.wrong || 0) + (correct ? 0 : 1),
        total: (existingResult?.total || 0) + 1,
        completed: existingResult?.completed || false,
      };

      const newResults = existingIndex >= 0
        ? [...prev.stageResults.slice(0, existingIndex), newResult, ...prev.stageResults.slice(existingIndex + 1)]
        : [...prev.stageResults, newResult];

      return { ...prev, stageResults: newResults };
    });
  };

  const handleAnswer = (correct: boolean) => {
    if (gameState.answered) return;

    updateStageResult(correct);

    if (correct) {
      if (gameState.soundOn) playCorrectSound();

      const newCombo = gameState.combo + 1;
      const newScore = gameState.score + (newCombo >= 3 ? 2 : 1);
      
      let comboMsg = '';
      if (newCombo === 3) comboMsg = encouragements.combo3;
      else if (newCombo === 5) comboMsg = encouragements.combo5;
      else if (newCombo === 7) comboMsg = encouragements.combo7;

      if (newCombo >= 3 && gameState.soundOn) {
        setTimeout(() => playComboSound(), 300);
      }

      const msg = comboMsg || getRandomEncouragement('correct');
      setFeedbackMessage(msg);
      setShowStars(true);
      setCharacterMood('celebrating');

      setGameState(prev => ({
        ...prev,
        score: newScore,
        stars: prev.stars + 1,
        combo: newCombo,
        maxCombo: Math.max(prev.maxCombo, newCombo),
        totalCorrect: prev.totalCorrect + 1,
        totalAttempted: prev.totalAttempted + 1,
        consecutiveWrong: 0,
        answered: true,
        wasCorrect: true,
      }));
    } else {
      if (gameState.soundOn) playWrongSound();

      const msg = getRandomEncouragement('wrong');
      setFeedbackMessage(msg);
      setCharacterMood('encouraging');

      setGameState(prev => ({
        ...prev,
        combo: 0,
        totalAttempted: prev.totalAttempted + 1,
        consecutiveWrong: prev.consecutiveWrong + 1,
        answered: true,
        wasCorrect: false,
      }));
    }
  };

  const markStageComplete = () => {
    setGameState(prev => {
      const existingIndex = prev.stageResults.findIndex(r => r.stageId === currentStage.id);
      if (existingIndex >= 0) {
        const updatedResult = { ...prev.stageResults[existingIndex], completed: true };
        const newResults = [...prev.stageResults.slice(0, existingIndex), updatedResult, ...prev.stageResults.slice(existingIndex + 1)];
        return { ...prev, stageResults: newResults };
      }
      return prev;
    });
  };

  const goToNext = () => {
    if (gameState.soundOn) playClickSound();
    resetFeedback();

    if (gameState.currentActivity < totalActivities - 1) {
      setGameState(prev => ({
        ...prev,
        currentActivity: prev.currentActivity + 1,
        answered: false,
        wasCorrect: null,
        showHint: false,
        attempts: 0,
      }));
    } else {
      if (gameState.soundOn) playStageCompleteSound();
      markStageComplete();
      setGameState(prev => ({
        ...prev,
        screen: 'stage-complete',
        answered: false,
        wasCorrect: null,
        showHint: false,
        attempts: 0,
      }));
    }
  };

  const goToPrev = () => {
    if (gameState.currentActivity > 0) {
      if (gameState.soundOn) playClickSound();
      resetFeedback();
      setGameState(prev => ({
        ...prev,
        currentActivity: prev.currentActivity - 1,
        answered: false,
        wasCorrect: null,
        showHint: false,
        attempts: 0,
      }));
    }
  };

  const retry = () => {
    if (gameState.soundOn) playClickSound();
    resetFeedback();
    setGameState(prev => ({
      ...prev,
      answered: false,
      wasCorrect: null,
      attempts: prev.attempts + 1,
    }));
  };

  const skip = () => {
    if (gameState.soundOn) playClickSound();
    goToNext();
  };

  const toggleHint = () => {
    if (gameState.soundOn) playHintSound();
    setGameState(prev => ({
      ...prev,
      showHint: !prev.showHint,
    }));
  };

  const goHome = () => {
    setGameState(prev => ({
      ...prev,
      screen: 'home',
    }));
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-amber-50 via-purple-50 to-pink-50 px-3 py-4 sm:px-4 sm:py-6">
      {/* Progress */}
      <ProgressBar
        currentStage={currentStage.id}
        totalStages={stages.length}
        currentActivity={gameState.currentActivity}
        totalActivities={totalActivities}
        score={gameState.score}
        combo={gameState.combo}
      />

      {/* Top controls */}
      <div className="mt-3 flex items-center justify-between sm:mt-4">
        <button
          onClick={goHome}
          className="rounded-xl bg-white/70 px-4 py-2.5 text-sm font-medium text-gray-500 shadow-sm transition hover:bg-white active:scale-95 sm:px-5 sm:text-base"
        >
          خانه
        </button>
        <div className="text-base font-bold text-amber-600 sm:text-lg">
          {currentStage.emoji} {currentStage.title}
        </div>
        <button
          onClick={() => setGameState(prev => ({ ...prev, soundOn: !prev.soundOn }))}
          className="rounded-xl bg-white/70 px-4 py-2.5 text-sm shadow-sm transition hover:bg-white active:scale-95 sm:px-5 sm:text-base"
        >
          {gameState.soundOn ? '🔊' : '🔇'}
        </button>
      </div>

      {/* Main content area */}
      <div className="flex flex-1 flex-col items-center justify-center py-4 sm:py-6">
        <div className="relative w-full max-w-lg">
          <StarBurst active={showStars} />
          <ActivityRenderer
            activity={currentActivity}
            onAnswer={handleAnswer}
            showHint={gameState.showHint}
            answered={gameState.answered}
            wasCorrect={gameState.wasCorrect}
            attempts={gameState.attempts}
          />
        </div>

        {/* Feedback */}
        {feedbackMessage && (
          <div className="mt-4 animate-slide-in sm:mt-6">
            <Character
              mood={characterMood}
              message={feedbackMessage}
              size="small"
            />
          </div>
        )}
      </div>

      {/* Bottom controls */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {/* Previous */}
        <button
          onClick={goToPrev}
          disabled={gameState.currentActivity === 0}
          className="rounded-xl bg-white/80 px-4 py-3 text-base font-medium text-gray-500 shadow-sm transition hover:bg-white disabled:opacity-30 active:scale-95 sm:px-5 sm:py-3.5 sm:text-lg"
        >
          قبلی
        </button>

        {/* Hint */}
        <button
          onClick={toggleHint}
          className={`rounded-xl px-4 py-3 text-base font-medium shadow-sm transition active:scale-95 sm:px-5 sm:py-3.5 sm:text-lg ${
            gameState.showHint
              ? 'bg-amber-100 text-amber-700'
              : 'bg-white/80 text-gray-500 hover:bg-white'
          }`}
        >
          راهنما
        </button>

        {/* Retry (only after wrong) */}
        {gameState.answered && !gameState.wasCorrect && (
          <button
            onClick={retry}
            className="animate-slide-in rounded-xl bg-blue-50 px-4 py-3 text-base font-medium text-blue-600 shadow-sm transition hover:bg-blue-100 active:scale-95 sm:px-5 sm:py-3.5 sm:text-lg"
          >
            دوباره
          </button>
        )}

        {/* Next / Skip */}
        {gameState.answered ? (
          <button
            onClick={goToNext}
            className="animate-slide-in rounded-xl bg-gradient-to-l from-amber-500 to-orange-500 px-5 py-3 text-base font-bold text-white shadow-md transition hover:shadow-lg active:scale-95 sm:px-7 sm:py-3.5 sm:text-lg"
          >
            بعدی
          </button>
        ) : (
          <button
            onClick={skip}
            className="rounded-xl bg-white/80 px-4 py-3 text-base font-medium text-gray-400 shadow-sm transition hover:bg-white active:scale-95 sm:px-5 sm:py-3.5 sm:text-lg"
          >
            رد کردن
          </button>
        )}
      </div>
    </div>
  );
}
