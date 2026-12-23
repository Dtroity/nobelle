import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  title?: string;
  subtitle?: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  eager?: boolean;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  title,
  subtitle,
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel = 'Original drawing',
  afterLabel = 'Final animation',
  eager = false,
}) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    updatePosition(e.clientX);
  };

  const loading = eager ? 'eager' : 'lazy';

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        className="relative aspect-video w-full overflow-hidden rounded-3xl border-2 border-[#1E1B4B]/10 bg-[#1E1B4B] shadow-lg select-none touch-none cursor-ew-resize"
        role="slider"
        aria-label={title ? `Before and after: ${title}` : 'Before and after comparison'}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 5));
          if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 5));
        }}
      >
        <img
          src={afterSrc}
          alt={afterAlt}
          loading={loading}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <img
          src={beforeSrc}
          alt={beforeAlt}
          loading={loading}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />

        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#1E1B4B]/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#FF6B4A] px-3 py-1 text-xs font-semibold text-white shadow-sm">
          {afterLabel}
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.4)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#1E1B4B] text-white shadow-xl">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>
      </div>

      {(title || subtitle) && (
        <div className="px-1">
          {title && <h3 className="font-display text-lg font-extrabold text-[#1E1B4B]">{title}</h3>}
          {subtitle && <p className="text-sm text-[#1E1B4B]/70">{subtitle}</p>}
        </div>
      )}
    </div>
  );
};
