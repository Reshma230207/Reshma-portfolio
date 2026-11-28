import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sliders, Sparkles } from 'lucide-react';
import { LUX_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';

interface Point {
  x: number; // normalized 0..1
  y: number; // normalized 0..1
  cls: 0 | 1;
}

type Metric = 'euclidean' | 'manhattan';

const PRESETS: Record<'clusters' | 'moons' | 'diagonal', Point[]> = {
  clusters: [
    { x: 0.24, y: 0.3, cls: 0 },
    { x: 0.3, y: 0.24, cls: 0 },
    { x: 0.21, y: 0.42, cls: 0 },
    { x: 0.35, y: 0.36, cls: 0 },
    { x: 0.28, y: 0.48, cls: 0 },
    { x: 0.72, y: 0.68, cls: 1 },
    { x: 0.66, y: 0.74, cls: 1 },
    { x: 0.78, y: 0.58, cls: 1 },
    { x: 0.62, y: 0.6, cls: 1 },
    { x: 0.75, y: 0.78, cls: 1 },
  ],
  moons: [
    { x: 0.2, y: 0.54, cls: 0 },
    { x: 0.28, y: 0.36, cls: 0 },
    { x: 0.4, y: 0.28, cls: 0 },
    { x: 0.52, y: 0.35, cls: 0 },
    { x: 0.6, y: 0.5, cls: 0 },
    { x: 0.4, y: 0.52, cls: 1 },
    { x: 0.48, y: 0.68, cls: 1 },
    { x: 0.62, y: 0.74, cls: 1 },
    { x: 0.74, y: 0.66, cls: 1 },
    { x: 0.8, y: 0.48, cls: 1 },
  ],
  diagonal: [
    { x: 0.2, y: 0.24, cls: 0 },
    { x: 0.34, y: 0.28, cls: 0 },
    { x: 0.24, y: 0.44, cls: 0 },
    { x: 0.44, y: 0.22, cls: 0 },
    { x: 0.76, y: 0.74, cls: 1 },
    { x: 0.62, y: 0.72, cls: 1 },
    { x: 0.78, y: 0.56, cls: 1 },
    { x: 0.54, y: 0.78, cls: 1 },
  ],
};

function dist(ax: number, ay: number, bx: number, by: number, metric: Metric): number {
  const dx = ax - bx;
  const dy = ay - by;
  return metric === 'euclidean' ? dx * dx + dy * dy : Math.abs(dx) + Math.abs(dy);
}

/**
 * Interactive browser-only K-Nearest Neighbors (KNN) Classifier Playground.
 */
export const LiveLabSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [points, setPoints] = useState<Point[]>(PRESETS.moons);
  const [activeClass, setActiveClass] = useState<0 | 1>(0);
  const [k, setK] = useState<number>(3);
  const [metric, setMetric] = useState<Metric>('euclidean');
  const [hoverPt, setHoverPt] = useState<{ x: number; y: number } | null>(null);

  const effectiveK = useMemo(() => Math.min(k, Math.max(1, points.length)), [k, points.length]);

  const classify = useCallback(
    (nx: number, ny: number): { cls: 0 | 1; confidence: number; neighbors: Point[] } => {
      if (points.length === 0) return { cls: 0, confidence: 0.5, neighbors: [] };
      const ranked = points
        .map((p) => ({ p, d: dist(nx, ny, p.x, p.y, metric) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, effectiveK);

      let votes0 = 0;
      let votes1 = 0;
      for (const r of ranked) {
        if (r.p.cls === 0) votes0++;
        else votes1++;
      }
      const cls: 0 | 1 = votes0 >= votes1 ? 0 : 1;
      const confidence = Math.max(votes0, votes1) / effectiveK;
      return { cls, confidence, neighbors: ranked.map((r) => r.p) };
    },
    [points, effectiveK, metric]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Draw real-time KNN decision boundary grid
    const cell = 10;
    for (let py = 0; py < h; py += cell) {
      for (let px = 0; px < w; px += cell) {
        const nx = (px + cell * 0.5) / w;
        const ny = (py + cell * 0.5) / h;
        const { cls, confidence } = classify(nx, ny);
        const alpha = 0.08 + confidence * 0.16;
        ctx.fillStyle = cls === 0 ? `rgba(84, 217, 232, ${alpha})` : `rgba(128, 85, 232, ${alpha})`;
        ctx.fillRect(px, py, cell, cell);
      }
    }

    // Subtle coordinate grid lines
    ctx.strokeStyle = 'rgba(245, 245, 250, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 6; i++) {
      const gx = (w / 6) * i;
      const gy = (h / 6) * i;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    // Draw hover nearest-neighbor rays
    if (hoverPt && points.length > 0) {
      const { cls, neighbors } = classify(hoverPt.x, hoverPt.y);
      const hx = hoverPt.x * w;
      const hy = hoverPt.y * h;
      for (const n of neighbors) {
        ctx.strokeStyle = cls === 0 ? 'rgba(84, 217, 232, 0.6)' : 'rgba(128, 85, 232, 0.65)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(n.x * w, n.y * h);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.fillStyle = cls === 0 ? '#54D9E8' : '#8055E8';
      ctx.beginPath();
      ctx.arc(hx, hy, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw training points
    for (const p of points) {
      const px = p.x * w;
      const py = p.y * h;
      ctx.fillStyle = p.cls === 0 ? 'rgba(84, 217, 232, 0.25)' : 'rgba(128, 85, 232, 0.28)';
      ctx.beginPath();
      ctx.arc(px, py, 11, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = p.cls === 0 ? '#54D9E8' : '#8055E8';
      ctx.strokeStyle = '#F5F5FA';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(px, py, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }, [points, classify, hoverPt]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const nx = Math.min(0.97, Math.max(0.03, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(0.97, Math.max(0.03, (e.clientY - rect.top) / rect.height));
    setPoints((prev) => [...prev, { x: nx, y: ny, cls: activeClass }]);
  };

  const handleCanvasMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    setHoverPt({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  return (
    <section id="live-lab" className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          kicker="Interactive Demo"
          title="Live ML"
          highlight="Lab"
          subtitle="Interactive browser-only K-Nearest Neighbors (KNN) classifier playground built in TypeScript. Click anywhere on the canvas to place points and watch the decision boundary update live."
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: LUX_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Interactive KNN Canvas */}
          <SpotlightCard className="lg:col-span-8 rounded-3xl p-4 sm:p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-2 font-mono-code text-[#54D9E8]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>BROWSER DEMO · KNN CLASSIFIER (k = {effectiveK})</span>
              </span>
              <span className="font-mono-code text-[#F5F5FA]/65">
                {points.length} training points · Click canvas to add Class{' '}
                {activeClass === 0 ? 'A (Cyan)' : 'B (Violet)'}
              </span>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-[#F5F5FA]/12 bg-[#080810]">
              <canvas
                ref={canvasRef}
                width={680}
                height={380}
                onClick={handleCanvasClick}
                onMouseMove={handleCanvasMove}
                onMouseLeave={() => setHoverPt(null)}
                aria-label="Interactive KNN classifier decision boundary canvas"
                className="w-full h-auto block cursor-crosshair"
              />
            </div>

            <p className="text-xs text-[#F5F5FA]/65 leading-relaxed">
              <strong>How this demo works:</strong> A K-Nearest Neighbors (KNN) classifier assigns
              every grid cell to the majority class among its <em>k</em> closest training points in
              2D space. Hover over the canvas to trace live neighbor connections from your pointer.
            </p>
          </SpotlightCard>

          {/* Controls & Parameters */}
          <SpotlightCard className="lg:col-span-4 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#54D9E8]">
                <Sliders className="w-4 h-4" />
                <span>Classifier Controls</span>
              </div>

              {/* Active Class Picker */}
              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-[#F5F5FA]/75">
                  Point Class to Place
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveClass(0)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      activeClass === 0
                        ? 'bg-[#54D9E8]/20 border-[#54D9E8] text-[#54D9E8]'
                        : 'bg-[#080810]/70 border-[#F5F5FA]/12 text-[#F5F5FA]/70 hover:text-[#F5F5FA]'
                    }`}
                  >
                    Class A (Cyan)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveClass(1)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      activeClass === 1
                        ? 'bg-[#8055E8]/25 border-[#8055E8] text-[#F5F5FA]'
                        : 'bg-[#080810]/70 border-[#F5F5FA]/12 text-[#F5F5FA]/70 hover:text-[#F5F5FA]'
                    }`}
                  >
                    Class B (Violet)
                  </button>
                </div>
              </div>

              {/* K Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="knn-k-slider" className="font-medium text-[#F5F5FA]/80">
                    Neighbors (k)
                  </label>
                  <span className="font-mono-code text-[#54D9E8] font-semibold">k = {k}</span>
                </div>
                <input
                  id="knn-k-slider"
                  type="range"
                  min={1}
                  max={9}
                  step={2}
                  value={k}
                  onChange={(e) => setK(Number(e.target.value))}
                  className="w-full accent-[#54D9E8] cursor-pointer"
                />
                <div className="flex justify-between font-mono-code text-[10px] text-[#F5F5FA]/50">
                  <span>1 (Sharp)</span>
                  <span>5</span>
                  <span>9 (Smooth)</span>
                </div>
              </div>

              {/* Distance Metric */}
              <div className="space-y-2">
                <span className="block text-xs font-medium text-[#F5F5FA]/75">Distance Metric</span>
                <div className="grid grid-cols-2 gap-2">
                  {(['euclidean', 'manhattan'] as Metric[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMetric(m)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium capitalize border transition-colors cursor-pointer ${
                        metric === m
                          ? 'bg-[#4A8DFF]/20 border-[#4A8DFF] text-[#F5F5FA]'
                          : 'bg-[#080810]/70 border-[#F5F5FA]/12 text-[#F5F5FA]/65'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Presets */}
              <div className="space-y-2">
                <span className="block text-xs font-medium text-[#F5F5FA]/75">Load Pattern</span>
                <div className="flex flex-wrap gap-2">
                  {(['moons', 'clusters', 'diagonal'] as const).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setPoints(PRESETS[preset])}
                      className="px-3 py-1.5 rounded-lg text-xs capitalize bg-[#080810]/80 border border-[#F5F5FA]/12 text-[#F5F5FA]/75 hover:border-[#54D9E8] cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPoints([])}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium bg-[#080810]/85 border border-[#F5F5FA]/14 text-[#F5F5FA]/80 hover:border-[#54D9E8] hover:text-[#54D9E8] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Canvas</span>
            </button>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};

