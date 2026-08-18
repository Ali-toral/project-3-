import { useState, useEffect } from 'react';
import { GameState } from './types';
import { stages } from './gameData';
import { HomeScreen } from './components/HomeScreen';
import { HelpScreen } from './components/HelpScreen';
import { Tutorial } from './components/Tutorial';
import { StagesScreen } from './components/StagesScreen';
import { GameScreen } from './components/GameScreen';
import { StageComplete } from './components/StageComplete';
import { GameComplete } from './components/GameComplete';
import { MentorDashboard } from './components/MentorDashboard';
import { toggleBackgroundMusic } from './sounds';

const initialGameState: GameState = {
  currentStage: 0,
  currentActivity: 0,
  score: 0,
  stars: 0,
  combo: 0,
  maxCombo: 0,
  totalCorrect: 0,
  totalAttempted: 0,
  consecutiveWrong: 0,
  soundOn: true,
  screen: 'home',
  showHint: false,
  answered: false,
  wasCorrect: null,
  attempts: 0,
  stageResults: [],
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);

  useEffect(() => {
    if (gameState.soundOn && gameState.screen === 'game') {
      toggleBackgroundMusic(true);
    } else {
      toggleBackgroundMusic(false);
    }
  }, [gameState.soundOn, gameState.screen]);

  const handleStart = () => {
    setGameState(prev => ({
      ...prev,
      screen: 'tutorial',
    }));
  };

  const handleTutorialComplete = () => {
    setGameState(prev => ({
      ...prev,
      screen: 'stages',
    }));
  };

  const handleSelectStage = (stageIndex: number) => {
    setGameState(prev => ({
      ...prev,
      screen: 'game',
      currentStage: stageIndex,
      currentActivity: 0,
      answered: false,
      wasCorrect: null,
      showHint: false,
      attempts: 0,
    }));
  };

  const handleToggleSound = () => {
    setGameState(prev => ({
      ...prev,
      soundOn: !prev.soundOn,
    }));
  };

  const handleHelp = () => {
    setGameState(prev => ({
      ...prev,
      screen: 'help',
    }));
  };

  const handleMentor = () => {
    setGameState(prev => ({
      ...prev,
      screen: 'mentor',
    }));
  };

  const handleBackFromHelp = () => {
    setGameState(prev => ({
      ...prev,
      screen: 'home',
    }));
  };

  const handleBackFromStages = () => {
    setGameState(prev => ({
      ...prev,
      screen: 'home',
    }));
  };

  const handleNextStage = () => {
    const nextStage = gameState.currentStage + 1;
    if (nextStage < stages.length) {
      setGameState(prev => ({
        ...prev,
        screen: 'stages',
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        screen: 'game-complete',
      }));
    }
  };

  const handleGoHome = () => {
    setGameState(prev => ({
      ...prev,
      screen: 'home',
    }));
  };

  const handleRestart = () => {
    setGameState({
      ...initialGameState,
      soundOn: gameState.soundOn,
    });
  };

  switch (gameState.screen) {
    case 'home':
      return (
        <HomeScreen
          onStart={handleStart}
          onHelp={handleHelp}
          onMentor={handleMentor}
          onToggleSound={handleToggleSound}
          soundOn={gameState.soundOn}
          totalStars={gameState.stars}
        />
      );

    case 'help':
      return <HelpScreen onBack={handleBackFromHelp} />;

    case 'mentor':
      return <MentorDashboard gameState={gameState} onBack={handleGoHome} />;

    case 'tutorial':
      return <Tutorial onComplete={handleTutorialComplete} />;

    case 'stages':
      return (
        <StagesScreen
          stageResults={gameState.stageResults}
          onSelectStage={handleSelectStage}
          onBack={handleBackFromStages}
        />
      );

    case 'game':
      return (
        <GameScreen
          gameState={gameState}
          setGameState={setGameState}
        />
      );

    case 'stage-complete': {
      const stage = stages[gameState.currentStage];
      return (
        <StageComplete
          stageNumber={stage.id}
          totalStages={stages.length}
          stageTitle={stage.title}
          stageEmoji={stage.emoji}
          score={gameState.score}
          onNext={handleNextStage}
          onHome={handleGoHome}
        />
      );
    }

    case 'game-complete':
      return (
        <GameComplete
          totalScore={gameState.score}
          maxCombo={gameState.maxCombo}
          totalCorrect={gameState.totalCorrect}
          onHome={handleGoHome}
          onRestart={handleRestart}
        />
      );

    default:
      return null;
  }
}
