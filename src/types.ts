export type ShapeType = 
  | 'square' | 'rectangle' | 'circle' | 'triangle' 
  | 'heart' | 'star' | 'butterfly' | 'flower' 
  | 'house' | 'balloon' | 'snowman' | 'arrow'
  | 'diamond' | 'pentagon' | 'hexagon' | 'cross'
  | 'blob1' | 'blob2' | 'lightning' | 'moon';

export type ActivityType =
  | 'find-shape'          // پیدا کردن شکل
  | 'yes-no'              // بله یا نه
  | 'find-line'           // پیدا کردن خط وسط
  | 'select-line'         // انتخاب خط تقارن
  | 'complete-shape'      // کامل کردن شکل
  | 'mirror-game'         // بازی آینه
  | 'compare-halves'      // مقایسه دو نیمه
  | 'select-symmetric'    // انتخاب شکل متقارن
  | 'select-asymmetric'   // انتخاب شکل نامتقارن
  | 'draw-line'           // کشیدن خط تقارن
  | 'connect-halves'      // وصل کردن دو نیمه
  | 'puzzle'              // پازل تقارن
  | 'find-different'      // پیدا کردن شکل متفاوت
  | 'true-false'          // درست یا نادرست
  | 'memory-game'         // بازی حافظه تصویری
  | 'tutorial';           // آموزش

export type LineDirection = 'vertical' | 'horizontal' | 'diagonal-left' | 'diagonal-right';

export interface Activity {
  id: number;
  type: ActivityType;
  stage: number;
  prompt: string;
  hint: string;
  difficulty: number; // 1-5
  shape?: ShapeType;
  shapes?: ShapeType[];
  options?: ActivityOption[];
  correctAnswer: number | number[] | string;
  lineOptions?: LineDirection[];
  correctLine?: LineDirection;
  showSymmetryLine?: boolean;
  animation?: 'fold' | 'mirror' | 'split' | 'none';
}

export interface ActivityOption {
  id: number;
  label?: string;
  shape?: ShapeType;
  emoji?: string;
  isCorrect: boolean;
}

export interface GameState {
  currentStage: number;
  currentActivity: number;
  score: number;
  stars: number;
  combo: number;
  maxCombo: number;
  totalCorrect: number;
  totalAttempted: number;
  consecutiveWrong: number;
  soundOn: boolean;
  screen: 'home' | 'tutorial' | 'stages' | 'game' | 'stage-complete' | 'game-complete' | 'help' | 'mentor';
  showHint: boolean;
  answered: boolean;
  wasCorrect: boolean | null;
  attempts: number;
  stageResults: StageResult[];
}

export interface StageResult {
  stageId: number;
  correct: number;
  wrong: number;
  total: number;
  completed: boolean;
}

export interface Stage {
  id: number;
  title: string;
  description: string;
  emoji: string;
  difficulty: number; // 1-4 (آسان تا سخت)
  activities: Activity[];
}
