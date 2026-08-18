interface CharacterProps {
  mood: 'happy' | 'excited' | 'thinking' | 'encouraging' | 'celebrating';
  message?: string;
  size?: 'small' | 'medium' | 'large';
}

export function Character({ mood, message, size = 'medium' }: CharacterProps) {
  const sizeClasses = {
    small: 'text-5xl',
    medium: 'text-7xl',
    large: 'text-9xl',
  };

  // سنجاب با حالت‌های مختلف
  const squirrelFace = {
    happy: '🐿️😊',
    excited: '🐿️🤩',
    thinking: '🐿️🤔',
    encouraging: '🐿️💪',
    celebrating: '🐿️🎉',
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className={`${sizeClasses[size]} animate-float select-none`}>
        <span role="img" aria-label="character">{squirrelFace[mood]}</span>
      </div>
      {message && (
        <div className="animate-slide-in max-w-sm rounded-2xl bg-white/90 px-5 py-3 text-center text-lg font-medium text-gray-700 shadow-md backdrop-blur-sm sm:max-w-md sm:text-xl">
          <span className="text-amber-600 font-bold ml-2">سنجابک:</span>
          {message}
        </div>
      )}
    </div>
  );
}

export function SmallCharacter({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 shadow-sm backdrop-blur-sm">
      <span className="text-3xl">🐿️</span>
      <span className="text-base font-medium text-gray-600 sm:text-lg">{message}</span>
    </div>
  );
}
