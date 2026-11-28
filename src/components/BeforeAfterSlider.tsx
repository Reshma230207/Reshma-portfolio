import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

/**
 * Draggable & keyboard-accessible Before & After UI / System Redesign Comparison Slider.
 */
export const BeforeAfterSlider: React.FC = () => {
  const [pos, setPos] = useState(54);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(92, Math.max(8, pct)));
  };

  return (
    <SpotlightCard className="rounded-3xl p-6 sm:p-8 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="font-mono-code text-xs uppercase tracking-wider text-[#54D9E8]">
            UI &amp; Architecture Evolution
          </span>
          <h3 className="text-xl font-semibold text-[#F5F5FA] mt-1">
            Before &amp; After Interface Comparison
          </h3>
        </div>
        <span className="font-mono-code text-xs text-[#F5F5FA]/65">
          Drag slider horizontally ({Math.round(pos)}%)
        </span>
      </div>

      <div
        ref={containerRef}
        onPointerDown={(e) => {
          dragging.current = true;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging.current) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        className="relative h-64 sm:h-72 rounded-2xl overflow-hidden border border-[#F5F5FA]/14 select-none touch-none cursor-ew-resize"
      >
        {/* AFTER Layer (Full width underneath) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1126] via-[#101226] to-[#080810] p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-[#54D9E8]/15 border border-[#54D9E8]/45 text-[#54D9E8]">
              AFTER · 3D &amp; AI-INTERACTIVE SYSTEM
            </span>
            <span className="font-mono-code text-xs text-[#54D9E8]">React + Framer Motion</span>
          </div>
          <div className="grid grid-cols-3 gap-3 my-auto">
            {[
              ['3D Depth Stage', 'Interactive neural sphere & tilted showcases'],
              ['Live ML Lab', 'Real-time browser KNN decision boundary'],
              ['Role-Fit Brief', 'Recruiter mode & architecture diagrams'],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="rounded-xl p-3 sm:p-4 bg-[#080810]/80 border border-[#54D9E8]/30 space-y-1"
              >
                <div className="text-xs sm:text-sm font-semibold text-[#54D9E8]">{title}</div>
                <div className="text-[11px] text-[#F5F5FA]/75 hidden sm:block">{desc}</div>
              </div>
            ))}
          </div>
          <div className="font-mono-code text-[11px] text-[#F5F5FA]/65">
            Guided storytelling · WCAG AA contrast · Interactive case studies
          </div>
        </div>

        {/* BEFORE Layer (Clipped to slider position) */}
        <div
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          className="absolute inset-0 bg-[#141418] p-6 sm:p-8 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/75">
              BEFORE · STATIC BASELINE
            </span>
          </div>
          <div className="space-y-3 my-auto max-w-md">
            <div className="h-5 w-48 rounded bg-white/15" />
            <div className="h-3 w-full rounded bg-white/10" />
            <div className="h-3 w-4/5 rounded bg-white/10" />
            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="h-14 rounded border border-white/15 bg-white/5" />
              <div className="h-14 rounded border border-white/15 bg-white/5" />
            </div>
          </div>
          <div className="font-mono-code text-[11px] text-white/45">
            Plain static HTML list · Collapsed details · No interactive ML demos
          </div>
        </div>

        {/* Divider & Handle */}
        <div
          style={{ left: `${pos}%` }}
          className="absolute top-0 bottom-0 w-0.5 bg-[#54D9E8] shadow-[0_0_14px_rgba(84,217,232,0.8)] -translate-x-1/2 pointer-events-none"
        >
          <button
            type="button"
            role="slider"
            aria-label="Before and after comparison slider"
            aria-valuemin={8}
            aria-valuemax={92}
            aria-valuenow={Math.round(pos)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') setPos((p) => Math.max(8, p - 4));
              if (e.key === 'ArrowRight') setPos((p) => Math.min(92, p + 4));
            }}
            className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#080810] border-2 border-[#54D9E8] text-[#54D9E8] grid place-items-center shadow-xl cursor-ew-resize"
          >
            <MoveHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </SpotlightCard>
  );
};

