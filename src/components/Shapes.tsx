import { ShapeType, LineDirection } from '../types';

interface ShapeProps {
  type: ShapeType;
  size?: number;
  color?: string;
  showLine?: LineDirection | null;
  lineColor?: string;
  half?: 'left' | 'right' | 'top' | 'bottom' | null;
  mirror?: boolean;
  className?: string;
  opacity?: number;
}

const shapeColors: Record<ShapeType, string> = {
  square: '#6366f1',
  rectangle: '#8b5cf6',
  circle: '#f59e0b',
  triangle: '#10b981',
  heart: '#ef4444',
  star: '#f59e0b',
  butterfly: '#a855f7',
  flower: '#ec4899',
  house: '#3b82f6',
  balloon: '#f43f5e',
  snowman: '#60a5fa',
  arrow: '#14b8a6',
  diamond: '#06b6d4',
  pentagon: '#8b5cf6',
  hexagon: '#f97316',
  cross: '#22c55e',
  blob1: '#d946ef',
  blob2: '#64748b',
  lightning: '#eab308',
  moon: '#fbbf24',
};

export function Shape({ type, size = 120, color, showLine, lineColor = '#ef4444', half, mirror, className = '', opacity = 1 }: ShapeProps) {
  const fillColor = color || shapeColors[type];
  const s = size;
  const cx = s / 2;
  const cy = s / 2;

  const clipId = `clip-${type}-${half}-${Math.random().toString(36).substr(2, 9)}`;

  const renderClipPath = () => {
    if (!half) return null;
    let clipRect;
    switch (half) {
      case 'left':
        clipRect = <rect x="0" y="0" width={cx} height={s} />;
        break;
      case 'right':
        clipRect = <rect x={cx} y="0" width={cx} height={s} />;
        break;
      case 'top':
        clipRect = <rect x="0" y="0" width={s} height={cy} />;
        break;
      case 'bottom':
        clipRect = <rect x="0" y={cy} width={s} height={cy} />;
        break;
    }
    return (
      <defs>
        <clipPath id={clipId}>
          {clipRect}
        </clipPath>
      </defs>
    );
  };

  const renderLine = () => {
    if (!showLine) return null;
    let x1, y1, x2, y2;
    switch (showLine) {
      case 'vertical':
        x1 = cx; y1 = 0; x2 = cx; y2 = s;
        break;
      case 'horizontal':
        x1 = 0; y1 = cy; x2 = s; y2 = cy;
        break;
      case 'diagonal-left':
        x1 = 0; y1 = 0; x2 = s; y2 = s;
        break;
      case 'diagonal-right':
        x1 = s; y1 = 0; x2 = 0; y2 = s;
        break;
    }
    return (
      <line
        x1={x1} y1={y1} x2={x2} y2={y2}
        stroke={lineColor}
        strokeWidth={4}
        strokeDasharray="8,4"
        strokeLinecap="round"
      />
    );
  };

  const renderShape = () => {
    const props = half ? { clipPath: `url(#${clipId})` } : {};
    const m = s * 0.1; // margin

    switch (type) {
      case 'square':
        return <rect x={m} y={m} width={s - 2*m} height={s - 2*m} rx={4} fill={fillColor} {...props} />;

      case 'rectangle':
        return <rect x={m} y={s*0.2} width={s - 2*m} height={s*0.6} rx={4} fill={fillColor} {...props} />;

      case 'circle':
        return <circle cx={cx} cy={cy} r={cx - m} fill={fillColor} {...props} />;

      case 'triangle':
        return <polygon points={`${cx},${m} ${s - m},${s - m} ${m},${s - m}`} fill={fillColor} {...props} />;

      case 'heart': {
        const heartPath = `M ${cx} ${s*0.85} 
          C ${s*0.1} ${s*0.55}, ${s*0.05} ${s*0.2}, ${cx} ${s*0.3}
          C ${s*0.95} ${s*0.2}, ${s*0.9} ${s*0.55}, ${cx} ${s*0.85} Z`;
        return <path d={heartPath} fill={fillColor} {...props} />;
      }

      case 'star': {
        const points = [];
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? cx - m : (cx - m) * 0.45;
          const angle = (Math.PI / 2) + (i * Math.PI / 5);
          points.push(`${cx + r * Math.cos(angle)},${cy - r * Math.sin(angle)}`);
        }
        return <polygon points={points.join(' ')} fill={fillColor} {...props} />;
      }

      case 'butterfly': {
        return (
          <g {...props}>
            {/* Left wing */}
            <ellipse cx={cx - s*0.2} cy={cy - s*0.1} rx={s*0.22} ry={s*0.28} fill={fillColor} transform={`rotate(-15 ${cx - s*0.2} ${cy - s*0.1})`} />
            <ellipse cx={cx - s*0.15} cy={cy + s*0.18} rx={s*0.17} ry={s*0.2} fill={fillColor} opacity={0.8} transform={`rotate(15 ${cx - s*0.15} ${cy + s*0.18})`} />
            {/* Right wing */}
            <ellipse cx={cx + s*0.2} cy={cy - s*0.1} rx={s*0.22} ry={s*0.28} fill={fillColor} transform={`rotate(15 ${cx + s*0.2} ${cy - s*0.1})`} />
            <ellipse cx={cx + s*0.15} cy={cy + s*0.18} rx={s*0.17} ry={s*0.2} fill={fillColor} opacity={0.8} transform={`rotate(-15 ${cx + s*0.15} ${cy + s*0.18})`} />
            {/* Body */}
            <ellipse cx={cx} cy={cy} rx={s*0.04} ry={s*0.32} fill="#4a3728" />
            {/* Antennae */}
            <line x1={cx - 2} y1={cy - s*0.3} x2={cx - s*0.12} y2={cy - s*0.42} stroke="#4a3728" strokeWidth={2} strokeLinecap="round" />
            <line x1={cx + 2} y1={cy - s*0.3} x2={cx + s*0.12} y2={cy - s*0.42} stroke="#4a3728" strokeWidth={2} strokeLinecap="round" />
            <circle cx={cx - s*0.12} cy={cy - s*0.43} r={3} fill="#4a3728" />
            <circle cx={cx + s*0.12} cy={cy - s*0.43} r={3} fill="#4a3728" />
          </g>
        );
      }

      case 'flower': {
        const petalCount = 6;
        return (
          <g {...props}>
            {Array.from({ length: petalCount }).map((_, i) => {
              const angle = (i * 360) / petalCount;
              return (
                <ellipse
                  key={i}
                  cx={cx}
                  cy={cy - s * 0.2}
                  rx={s * 0.12}
                  ry={s * 0.22}
                  fill={fillColor}
                  transform={`rotate(${angle} ${cx} ${cy})`}
                  opacity={0.85}
                />
              );
            })}
            <circle cx={cx} cy={cy} r={s * 0.12} fill="#fbbf24" />
          </g>
        );
      }

      case 'house':
        return (
          <g {...props}>
            <rect x={s*0.2} y={cy} width={s*0.6} height={s*0.4} fill={fillColor} />
            <polygon points={`${s*0.15},${cy} ${cx},${s*0.12} ${s*0.85},${cy}`} fill="#ef4444" />
            <rect x={s*0.4} y={s*0.6} width={s*0.2} height={s*0.3} fill="#92400e" />
          </g>
        );

      case 'balloon':
        return (
          <g {...props}>
            <ellipse cx={cx} cy={cy - s*0.05} rx={s*0.28} ry={s*0.33} fill={fillColor} />
            <polygon points={`${cx - s*0.06},${cy + s*0.27} ${cx},${cy + s*0.35} ${cx + s*0.06},${cy + s*0.27}`} fill={fillColor} />
            <line x1={cx} y1={cy + s*0.35} x2={cx} y2={s*0.92} stroke="#9ca3af" strokeWidth={2} />
          </g>
        );

      case 'snowman':
        return (
          <g {...props}>
            <circle cx={cx} cy={s*0.7} r={s*0.22} fill="#e2e8f0" stroke="#94a3b8" strokeWidth={1} />
            <circle cx={cx} cy={s*0.42} r={s*0.17} fill="#e2e8f0" stroke="#94a3b8" strokeWidth={1} />
            <circle cx={cx} cy={s*0.2} r={s*0.12} fill="#e2e8f0" stroke="#94a3b8" strokeWidth={1} />
            <circle cx={cx - s*0.04} cy={s*0.18} r={2} fill="#1e293b" />
            <circle cx={cx + s*0.04} cy={s*0.18} r={2} fill="#1e293b" />
            <path d={`M ${cx - s*0.03} ${s*0.22} Q ${cx} ${s*0.25} ${cx + s*0.03} ${s*0.22}`} fill="none" stroke="#1e293b" strokeWidth={1.5} />
          </g>
        );

      case 'arrow':
        return (
          <g {...props}>
            <polygon points={`${cx},${m} ${s - m},${cy} ${s*0.65},${cy} ${s*0.65},${s - m} ${s*0.35},${s - m} ${s*0.35},${cy} ${m},${cy}`} fill={fillColor} />
          </g>
        );

      case 'diamond':
        return <polygon points={`${cx},${m} ${s - m},${cy} ${cx},${s - m} ${m},${cy}`} fill={fillColor} {...props} />;

      case 'pentagon': {
        const pts = [];
        for (let i = 0; i < 5; i++) {
          const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          pts.push(`${cx + (cx - m) * Math.cos(angle)},${cy + (cy - m) * Math.sin(angle)}`);
        }
        return <polygon points={pts.join(' ')} fill={fillColor} {...props} />;
      }

      case 'hexagon': {
        const pts = [];
        for (let i = 0; i < 6; i++) {
          const angle = (i * 2 * Math.PI) / 6;
          pts.push(`${cx + (cx - m) * Math.cos(angle)},${cy + (cy - m) * Math.sin(angle)}`);
        }
        return <polygon points={pts.join(' ')} fill={fillColor} {...props} />;
      }

      case 'cross':
        return (
          <g {...props}>
            <rect x={s*0.35} y={m} width={s*0.3} height={s - 2*m} rx={3} fill={fillColor} />
            <rect x={m} y={s*0.35} width={s - 2*m} height={s*0.3} rx={3} fill={fillColor} />
          </g>
        );

      case 'blob1':
        return <path d={`M ${cx} ${m} C ${s*0.8} ${s*0.15}, ${s*0.95} ${s*0.5}, ${s*0.7} ${s*0.7} C ${s*0.55} ${s*0.85}, ${s*0.3} ${s*0.9}, ${s*0.2} ${s*0.65} C ${s*0.05} ${s*0.35}, ${s*0.15} ${s*0.15}, ${cx} ${m} Z`} fill={fillColor} {...props} />;

      case 'blob2':
        return <path d={`M ${s*0.3} ${m} C ${s*0.7} ${s*0.05}, ${s*0.9} ${s*0.3}, ${s*0.85} ${s*0.55} C ${s*0.8} ${s*0.8}, ${s*0.5} ${s*0.95}, ${s*0.25} ${s*0.8} C ${s*0.05} ${s*0.65}, ${s*0.1} ${s*0.2}, ${s*0.3} ${m} Z`} fill={fillColor} {...props} />;

      case 'lightning':
        return <polygon points={`${s*0.55},${m} ${s*0.3},${cy} ${s*0.48},${cy} ${s*0.35},${s - m} ${s*0.7},${s*0.4} ${s*0.52},${s*0.4} ${s*0.65},${m}`} fill={fillColor} {...props} />;

      case 'moon':
        // هلال ماه بزرگتر و واضح‌تر
        return (
          <g {...props}>
            <circle cx={cx} cy={cy} r={cx - m} fill={fillColor} />
            <circle cx={cx + s*0.2} cy={cy - s*0.05} r={(cx - m) * 0.7} fill="#f0f4ff" />
          </g>
        );

      default:
        return <rect x={m} y={m} width={s - 2*m} height={s - 2*m} fill={fillColor} {...props} />;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${s} ${s}`}
      className={className}
      style={{ 
        opacity,
        transform: mirror ? 'scaleX(-1)' : undefined,
      }}
    >
      {renderClipPath()}
      {renderShape()}
      {renderLine()}
    </svg>
  );
}

export function MirrorFrame({ size = 140, children }: { size?: number; children: import('react').ReactNode }) {
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size + 20, height: size + 20 }}>
      <div className="absolute inset-0 rounded-xl border-4 border-amber-400 bg-gradient-to-br from-amber-100/30 to-amber-200/30 shadow-lg" />
      <div className="relative z-10">{children}</div>
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-lg">🪞</div>
    </div>
  );
}
