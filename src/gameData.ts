import { Stage } from './types';

export const stages: Stage[] = [
  // ===== مرحله ۱: آشنایی با شکل‌ها =====
  {
    id: 1,
    title: 'آشنایی با شکل‌ها',
    description: 'شکل‌ها را بشناس!',
    emoji: '🔷',
    difficulty: 1,
    activities: [
      {
        id: 1, type: 'find-shape', stage: 1, difficulty: 1,
        prompt: 'مربع را پیدا کن!',
        hint: 'مربع چهار ضلع مساوی دارد.',
        shape: 'square',
        options: [
          { id: 0, shape: 'circle', label: 'دایره', emoji: '⚪', isCorrect: false },
          { id: 1, shape: 'square', label: 'مربع', emoji: '🟦', isCorrect: true },
          { id: 2, shape: 'triangle', label: 'مثلث', emoji: '🔺', isCorrect: false },
        ],
        correctAnswer: 1,
      },
      {
        id: 2, type: 'find-shape', stage: 1, difficulty: 1,
        prompt: 'دایره را پیدا کن!',
        hint: 'دایره گرد است.',
        shape: 'circle',
        options: [
          { id: 0, shape: 'star', label: 'ستاره', emoji: '⭐', isCorrect: false },
          { id: 1, shape: 'heart', label: 'قلب', emoji: '❤️', isCorrect: false },
          { id: 2, shape: 'circle', label: 'دایره', emoji: '⚪', isCorrect: true },
        ],
        correctAnswer: 2,
      },
      {
        id: 3, type: 'find-shape', stage: 1, difficulty: 1,
        prompt: 'قلب را پیدا کن!',
        hint: 'قلب شکل عشق است!',
        shape: 'heart',
        options: [
          { id: 0, shape: 'heart', label: 'قلب', emoji: '❤️', isCorrect: true },
          { id: 1, shape: 'diamond', label: 'لوزی', emoji: '💎', isCorrect: false },
          { id: 2, shape: 'star', label: 'ستاره', emoji: '⭐', isCorrect: false },
        ],
        correctAnswer: 0,
      },
      {
        id: 4, type: 'find-shape', stage: 1, difficulty: 1,
        prompt: 'ستاره را پیدا کن!',
        hint: 'ستاره گوشه‌های تیز دارد.',
        shape: 'star',
        options: [
          { id: 0, shape: 'square', label: 'مربع', emoji: '🟦', isCorrect: false },
          { id: 1, shape: 'star', label: 'ستاره', emoji: '⭐', isCorrect: true },
          { id: 2, shape: 'circle', label: 'دایره', emoji: '⚪', isCorrect: false },
        ],
        correctAnswer: 1,
      },
      {
        id: 5, type: 'find-shape', stage: 1, difficulty: 1,
        prompt: 'پروانه را پیدا کن!',
        hint: 'پروانه بال‌های زیبا دارد.',
        shape: 'butterfly',
        options: [
          { id: 0, shape: 'flower', label: 'گل', emoji: '🌸', isCorrect: false },
          { id: 1, shape: 'butterfly', label: 'پروانه', emoji: '🦋', isCorrect: true },
          { id: 2, shape: 'balloon', label: 'بادکنک', emoji: '🎈', isCorrect: false },
        ],
        correctAnswer: 1,
      },
    ],
  },

  // ===== مرحله ۲: دو طرف مثل هم هستند؟ =====
  {
    id: 2,
    title: 'دو طرف مثل هم؟',
    description: 'ببین دو طرف شبیه هم هستند!',
    emoji: '🪞',
    difficulty: 1,
    activities: [
      {
        id: 6, type: 'yes-no', stage: 2, difficulty: 1,
        prompt: 'دو طرف این پروانه مثل هم هستند؟',
        hint: 'به دو بال نگاه کن. شبیه هم هستند؟',
        shape: 'butterfly',
        showSymmetryLine: true,
        options: [
          { id: 0, label: 'بله!', emoji: '✅', isCorrect: true },
          { id: 1, label: 'نه', emoji: '❌', isCorrect: false },
        ],
        correctAnswer: 0,
      },
      {
        id: 7, type: 'yes-no', stage: 2, difficulty: 1,
        prompt: 'دو طرف این قلب مثل هم هستند؟',
        hint: 'یک خط وسط قلب بکش. دو طرف شبیه هم هستند؟',
        shape: 'heart',
        showSymmetryLine: true,
        options: [
          { id: 0, label: 'بله!', emoji: '✅', isCorrect: true },
          { id: 1, label: 'نه', emoji: '❌', isCorrect: false },
        ],
        correctAnswer: 0,
      },
      {
        id: 8, type: 'yes-no', stage: 2, difficulty: 2,
        prompt: 'دو طرف این شکل نامنظم مثل هم هستند؟',
        hint: 'خوب نگاه کن! این شکل نامنظم است.',
        shape: 'blob1',
        showSymmetryLine: true,
        options: [
          { id: 0, label: 'بله', emoji: '✅', isCorrect: false },
          { id: 1, label: 'نه!', emoji: '❌', isCorrect: true },
        ],
        correctAnswer: 1,
      },
      {
        id: 9, type: 'yes-no', stage: 2, difficulty: 1,
        prompt: 'دو طرف این ستاره مثل هم هستند؟',
        hint: 'ستاره از هر طرف مثل هم است.',
        shape: 'star',
        showSymmetryLine: true,
        options: [
          { id: 0, label: 'بله!', emoji: '✅', isCorrect: true },
          { id: 1, label: 'نه', emoji: '❌', isCorrect: false },
        ],
        correctAnswer: 0,
      },
      {
        id: 10, type: 'yes-no', stage: 2, difficulty: 2,
        prompt: 'دو طرف این ماه مثل هم هستند؟',
        hint: 'ماه هلالی از یک طرف خالی است.',
        shape: 'moon',
        showSymmetryLine: true,
        options: [
          { id: 0, label: 'بله', emoji: '✅', isCorrect: false },
          { id: 1, label: 'نه!', emoji: '❌', isCorrect: true },
        ],
        correctAnswer: 1,
      },
    ],
  },

  // ===== مرحله ۳: خط وسط را پیدا کن =====
  {
    id: 3,
    title: 'خط تقارن کجاست؟',
    description: 'خطی که شکل را دو قسمت مثل هم می‌کند!',
    emoji: '✂️',
    difficulty: 2,
    activities: [
      {
        id: 11, type: 'select-line', stage: 3, difficulty: 2,
        prompt: 'کدام خط قلب را به دو نیمه مثل هم تقسیم می‌کند؟',
        hint: 'قلب فقط خط تقارن عمودی دارد.',
        shape: 'heart',
        lineOptions: ['vertical', 'horizontal', 'diagonal-left'],
        correctLine: 'vertical',
        correctAnswer: 'vertical',
      },
      {
        id: 12, type: 'select-line', stage: 3, difficulty: 2,
        prompt: 'کدام خط پروانه را به دو نیمه مثل هم تقسیم می‌کند؟',
        hint: 'پروانه فقط خط تقارن عمودی دارد. بال‌ها کنار هم هستند.',
        shape: 'butterfly',
        lineOptions: ['vertical', 'horizontal', 'diagonal-right'],
        correctLine: 'vertical',
        correctAnswer: 'vertical',
      },
      {
        id: 13, type: 'select-line', stage: 3, difficulty: 3,
        prompt: 'کدام خط فلش را به دو نیمه مثل هم تقسیم می‌کند؟',
        hint: 'فلش فقط خط تقارن عمودی دارد.',
        shape: 'arrow',
        lineOptions: ['vertical', 'horizontal', 'diagonal-left'],
        correctLine: 'vertical',
        correctAnswer: 'vertical',
      },
      {
        id: 14, type: 'select-line', stage: 3, difficulty: 3,
        prompt: 'کدام خط خانه را به دو نیمه مثل هم تقسیم می‌کند؟',
        hint: 'خانه فقط خط تقارن عمودی دارد. در وسط است.',
        shape: 'house',
        lineOptions: ['vertical', 'horizontal', 'diagonal-right'],
        correctLine: 'vertical',
        correctAnswer: 'vertical',
      },
    ],
  },

  // ===== مرحله ۴: خط تقارن را انتخاب کن =====
  {
    id: 4,
    title: 'خط تقارن درست',
    description: 'خط تقارن شکل را مشخص کن!',
    emoji: '✏️',
    difficulty: 2,
    activities: [
      {
        id: 15, type: 'draw-line', stage: 4, difficulty: 2,
        prompt: 'خط تقارن ستاره کدام است؟',
        hint: 'ستاره خط تقارن عمودی دارد.',
        shape: 'star',
        correctLine: 'vertical',
        correctAnswer: 'vertical',
        lineOptions: ['vertical', 'horizontal', 'diagonal-left'],
      },
      {
        id: 16, type: 'draw-line', stage: 4, difficulty: 2,
        prompt: 'خط تقارن گل کدام است؟',
        hint: 'گل خط تقارن عمودی دارد.',
        shape: 'flower',
        correctLine: 'vertical',
        correctAnswer: 'vertical',
        lineOptions: ['vertical', 'diagonal-right', 'diagonal-left'],
      },
      {
        id: 17, type: 'draw-line', stage: 4, difficulty: 3,
        prompt: 'خط تقارن آدم‌برفی کدام است؟',
        hint: 'آدم‌برفی فقط خط تقارن عمودی دارد.',
        shape: 'snowman',
        correctLine: 'vertical',
        correctAnswer: 'vertical',
        lineOptions: ['vertical', 'horizontal', 'diagonal-left'],
      },
      {
        id: 18, type: 'draw-line', stage: 4, difficulty: 3,
        prompt: 'خط تقارن بادکنک کدام است؟',
        hint: 'بادکنک خط تقارن عمودی دارد.',
        shape: 'balloon',
        correctLine: 'vertical',
        correctAnswer: 'vertical',
        lineOptions: ['vertical', 'diagonal-left', 'diagonal-right'],
      },
    ],
  },

  // ===== مرحله ۵: کدام شکل خط تقارن دارد؟ =====
  {
    id: 5,
    title: 'شکل متقارن کدام است؟',
    description: 'شکل‌های متقارن را پیدا کن!',
    emoji: '🔍',
    difficulty: 2,
    activities: [
      {
        id: 19, type: 'select-symmetric', stage: 5, difficulty: 2,
        prompt: 'کدام شکل دو طرف مثل هم دارد؟',
        hint: 'فکر کن اگر از وسط تا کنی، دو طرف روی هم می‌افتند؟',
        options: [
          { id: 0, shape: 'heart', label: 'قلب', emoji: '❤️', isCorrect: true },
          { id: 1, shape: 'blob1', label: 'شکل نامنظم', emoji: '🫧', isCorrect: false },
          { id: 2, shape: 'lightning', label: 'رعد', emoji: '⚡', isCorrect: false },
        ],
        correctAnswer: 0,
      },
      {
        id: 20, type: 'select-symmetric', stage: 5, difficulty: 2,
        prompt: 'کدام شکل خط تقارن دارد؟',
        hint: 'شکل متقارن از دو طرف یکی است.',
        options: [
          { id: 0, shape: 'moon', label: 'ماه', emoji: '🌙', isCorrect: false },
          { id: 1, shape: 'butterfly', label: 'پروانه', emoji: '🦋', isCorrect: true },
          { id: 2, shape: 'blob2', label: 'شکل نامنظم', emoji: '🫧', isCorrect: false },
        ],
        correctAnswer: 1,
      },
      {
        id: 21, type: 'select-symmetric', stage: 5, difficulty: 3,
        prompt: 'کدام شکل خط تقارن دارد؟',
        hint: 'دو طرف شکل متقارن مثل هم هستند.',
        options: [
          { id: 0, shape: 'blob1', label: 'شکل نامنظم', emoji: '🫧', isCorrect: false },
          { id: 1, shape: 'lightning', label: 'رعد', emoji: '⚡', isCorrect: false },
          { id: 2, shape: 'flower', label: 'گل', emoji: '🌸', isCorrect: true },
        ],
        correctAnswer: 2,
      },
      {
        id: 22, type: 'select-symmetric', stage: 5, difficulty: 3,
        prompt: 'کدام شکل‌ها خط تقارن دارند؟ (دو تا انتخاب کن!)',
        hint: 'بیشتر از یک شکل خط تقارن دارد!',
        options: [
          { id: 0, shape: 'star', label: 'ستاره', emoji: '⭐', isCorrect: true },
          { id: 1, shape: 'blob2', label: 'شکل نامنظم', emoji: '🫧', isCorrect: false },
          { id: 2, shape: 'diamond', label: 'لوزی', emoji: '💎', isCorrect: true },
          { id: 3, shape: 'moon', label: 'ماه', emoji: '🌙', isCorrect: false },
        ],
        correctAnswer: [0, 2],
      },
    ],
  },

  // ===== مرحله ۶: کدام شکل خط تقارن ندارد؟ =====
  {
    id: 6,
    title: 'شکل بدون تقارن',
    description: 'شکلی که خط تقارن ندارد را پیدا کن!',
    emoji: '🚫',
    difficulty: 3,
    activities: [
      {
        id: 23, type: 'select-asymmetric', stage: 6, difficulty: 2,
        prompt: 'کدام شکل خط تقارن ندارد؟',
        hint: 'شکلی را پیدا کن که دو طرفش فرق دارد.',
        options: [
          { id: 0, shape: 'heart', label: 'قلب', emoji: '❤️', isCorrect: false },
          { id: 1, shape: 'star', label: 'ستاره', emoji: '⭐', isCorrect: false },
          { id: 2, shape: 'blob1', label: 'شکل نامنظم', emoji: '🫧', isCorrect: true },
        ],
        correctAnswer: 2,
      },
      {
        id: 24, type: 'select-asymmetric', stage: 6, difficulty: 2,
        prompt: 'کدام شکل خط تقارن ندارد؟',
        hint: 'فکر کن کدام شکل را نمی‌شود از وسط تا کرد.',
        options: [
          { id: 0, shape: 'butterfly', label: 'پروانه', emoji: '🦋', isCorrect: false },
          { id: 1, shape: 'lightning', label: 'رعد و برق', emoji: '⚡', isCorrect: true },
          { id: 2, shape: 'flower', label: 'گل', emoji: '🌸', isCorrect: false },
        ],
        correctAnswer: 1,
      },
      {
        id: 25, type: 'select-asymmetric', stage: 6, difficulty: 3,
        prompt: 'کدام شکل خط تقارن ندارد؟',
        hint: 'شکل نامتقارن از دو طرف فرق دارد.',
        options: [
          { id: 0, shape: 'diamond', label: 'لوزی', emoji: '💎', isCorrect: false },
          { id: 1, shape: 'snowman', label: 'آدم‌برفی', emoji: '⛄', isCorrect: false },
          { id: 2, shape: 'moon', label: 'ماه', emoji: '🌙', isCorrect: true },
          { id: 3, shape: 'cross', label: 'بعلاوه', emoji: '➕', isCorrect: false },
        ],
        correctAnswer: 2,
      },
      {
        id: 26, type: 'true-false', stage: 6, difficulty: 3,
        prompt: 'درست یا نادرست: «همه شکل‌ها خط تقارن دارند.»',
        hint: 'بعضی شکل‌ها مثل ماه یا رعد خط تقارن ندارند.',
        options: [
          { id: 0, label: 'درست', emoji: '✅', isCorrect: false },
          { id: 1, label: 'نادرست', emoji: '❌', isCorrect: true },
        ],
        correctAnswer: 1,
      },
    ],
  },

  // ===== مرحله ۷: بازی آینه =====
  {
    id: 7,
    title: 'بازی آینه',
    description: 'نیمه گمشده را پیدا کن!',
    emoji: '🪞',
    difficulty: 3,
    activities: [
      {
        id: 27, type: 'mirror-game', stage: 7, difficulty: 3,
        prompt: 'نیمه دیگر قلب را پیدا کن!',
        hint: 'نیمه‌ای را پیدا کن که مثل آینه باشد.',
        shape: 'heart',
        options: [
          { id: 0, shape: 'heart', label: 'این نیمه', emoji: '❤️', isCorrect: true },
          { id: 1, shape: 'star', label: 'این نیمه', emoji: '⭐', isCorrect: false },
          { id: 2, shape: 'circle', label: 'این نیمه', emoji: '⚪', isCorrect: false },
        ],
        correctAnswer: 0,
      },
      {
        id: 28, type: 'mirror-game', stage: 7, difficulty: 3,
        prompt: 'نیمه دیگر پروانه را پیدا کن!',
        hint: 'بال‌های پروانه مثل هم هستند.',
        shape: 'butterfly',
        options: [
          { id: 0, shape: 'flower', label: 'این نیمه', emoji: '🌸', isCorrect: false },
          { id: 1, shape: 'butterfly', label: 'این نیمه', emoji: '🦋', isCorrect: true },
          { id: 2, shape: 'star', label: 'این نیمه', emoji: '⭐', isCorrect: false },
        ],
        correctAnswer: 1,
      },
      {
        id: 29, type: 'complete-shape', stage: 7, difficulty: 3,
        prompt: 'شکل را کامل کن! نیمه مناسب را انتخاب کن.',
        hint: 'نیمه‌ای را پیدا کن که شکل کامل شود.',
        shape: 'star',
        options: [
          { id: 0, shape: 'star', label: 'ستاره', emoji: '⭐', isCorrect: true },
          { id: 1, shape: 'heart', label: 'قلب', emoji: '❤️', isCorrect: false },
          { id: 2, shape: 'square', label: 'مربع', emoji: '🟦', isCorrect: false },
        ],
        correctAnswer: 0,
      },
      {
        id: 30, type: 'complete-shape', stage: 7, difficulty: 3,
        prompt: 'شکل گل را کامل کن!',
        hint: 'گل‌برگ‌ها باید مثل هم باشند.',
        shape: 'flower',
        options: [
          { id: 0, shape: 'circle', label: 'دایره', emoji: '⚪', isCorrect: false },
          { id: 1, shape: 'flower', label: 'گل', emoji: '🌸', isCorrect: true },
          { id: 2, shape: 'butterfly', label: 'پروانه', emoji: '🦋', isCorrect: false },
        ],
        correctAnswer: 1,
      },
    ],
  },

  // ===== مرحله ۸: چالش نهایی =====
  {
    id: 8,
    title: 'چالش نهایی',
    description: 'همه چیز را یاد گرفتی! حالا امتحان کن!',
    emoji: '🏆',
    difficulty: 4,
    activities: [
      {
        id: 31, type: 'select-line', stage: 8, difficulty: 3,
        prompt: 'خط تقارن لوزی کدام است؟',
        hint: 'لوزی خط تقارن عمودی دارد.',
        shape: 'diamond',
        lineOptions: ['vertical', 'diagonal-left', 'diagonal-right'],
        correctLine: 'vertical',
        correctAnswer: 'vertical',
      },
      {
        id: 32, type: 'select-symmetric', stage: 8, difficulty: 3,
        prompt: 'کدام شکل‌ها خط تقارن دارند؟',
        hint: 'شکل متقارن از دو طرف یکی است.',
        options: [
          { id: 0, shape: 'arrow', label: 'فلش', emoji: '⬆️', isCorrect: true },
          { id: 1, shape: 'blob2', label: 'شکل نامنظم', emoji: '🫧', isCorrect: false },
          { id: 2, shape: 'house', label: 'خانه', emoji: '🏠', isCorrect: true },
        ],
        correctAnswer: [0, 2],
      },
      {
        id: 33, type: 'yes-no', stage: 8, difficulty: 3,
        prompt: 'آیا آدم‌برفی خط تقارن دارد؟',
        hint: 'آدم‌برفی از دو طرف مثل هم است.',
        shape: 'snowman',
        showSymmetryLine: true,
        options: [
          { id: 0, label: 'بله!', emoji: '✅', isCorrect: true },
          { id: 1, label: 'نه', emoji: '❌', isCorrect: false },
        ],
        correctAnswer: 0,
      },
      {
        id: 34, type: 'mirror-game', stage: 8, difficulty: 4,
        prompt: 'نیمه دیگر لوزی را پیدا کن!',
        hint: 'لوزی از دو طرف مثل هم است.',
        shape: 'diamond',
        options: [
          { id: 0, shape: 'triangle', label: 'مثلث', emoji: '🔺', isCorrect: false },
          { id: 1, shape: 'diamond', label: 'لوزی', emoji: '💎', isCorrect: true },
          { id: 2, shape: 'square', label: 'مربع', emoji: '🟦', isCorrect: false },
        ],
        correctAnswer: 1,
      },
      {
        id: 35, type: 'true-false', stage: 8, difficulty: 3,
        prompt: 'درست یا نادرست: «رعد و برق خط تقارن دارد.»',
        hint: 'رعد و برق شکل نامنظمی دارد.',
        options: [
          { id: 0, label: 'درست', emoji: '✅', isCorrect: false },
          { id: 1, label: 'نادرست', emoji: '❌', isCorrect: true },
        ],
        correctAnswer: 1,
      },
    ],
  },
];

export const encouragements = {
  correct: [
    'آفرین! 🌟',
    'عالی بود! 👏',
    'درست پیدا کردی! ⭐',
    'واااو! 🎉',
    'خیلی خوب! 💪',
    'محشری! ✨',
    'فوق‌العاده! 🏆',
    'دقیقاً! 👍',
  ],
  wrong: [
    'اوپس! یک بار دیگر!',
    'دوباره نگاه کن!',
    'نزدیک بود!',
    'یک بار دیگر امتحان کن!',
    'عیبی نداره! دوباره تلاش کن!',
  ],
  combo3: 'عالی پیش رفتی! 🔥',
  combo5: 'فوق‌العاده‌ای! 🌟🌟',
  combo7: 'خارق‌العاده! 🏆✨',
  stageComplete: 'مرحله تمام شد! 🎉',
  gameComplete: 'آفرین قهرمان! 🏆',
};

export function getRandomEncouragement(type: 'correct' | 'wrong'): string {
  const arr = encouragements[type];
  return arr[Math.floor(Math.random() * arr.length)];
}
