import { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  x: number;
  color: string;
  delay: number;
  size: number;
  rotation: number;
}

export function Confetti({ active }: { active: boolean }) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (active) {
      const colors = ['#ef4444', '#f59e0b', '#10b981', '#6366f1', '#ec4899', '#8b5cf6', '#06b6d4'];
      const newPieces: ConfettiPiece[] = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 1.5,
        size: 6 + Math.random() * 10,
        rotation: Math.random() * 360,
      }));
      setPieces(newPieces);
      const timer = setTimeout(() => setPieces([]), 3500);
      return () => clearTimeout(timer);
    } else {
      setPieces([]);
    }
  }, [active]);

  if (pieces.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece absolute"
          style={{
            left: `${p.x}%`,
            top: '-20px',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
}

export function StarBurst({ active }: { active: boolean }) {
  if (!active) return null;
  
  return (
    <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center">
      {[...Array(6)].map((_, i) => (
        <span
          key={i}
          className="animate-star-pop absolute text-2xl sm:text-3xl"
          style={{
            animationDelay: `${i * 0.1}s`,
            transform: `translate(${Math.cos(i * 60 * Math.PI / 180) * 60}px, ${Math.sin(i * 60 * Math.PI / 180) * 60}px)`,
          }}
        >
          ⭐
        </span>
      ))}
    </div>
  );
}
