import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Vec3 {
  x: number;
  y: number;
  z: number;
  hue: 'violet' | 'blue' | 'cyan';
  size: number;
}

/**
 * Lightweight 3D perspective neural sphere + orbital rings engine.
 * Projects true 3D coordinates with mouse-driven pitch/yaw and depth sorting.
 */
export const NeuralCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const pointer = { nx: 0, ny: 0, targetNx: 0, targetNy: 0 };
    let width = 0;
    let height = 0;
    let vertices: Vec3[] = [];
    let edges: Array<[number, number]> = [];
    let raf = 0;
    let angleY = 0;
    let angleX = 0.25;

    const palette = {
      violet: '128, 85, 232',
      blue: '74, 141, 255',
      cyan: '84, 217, 232',
    };

    const initGeometry = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = isMobile ? 28 : 48;
      const hues: Array<Vec3['hue']> = ['violet', 'blue', 'cyan'];
      vertices = [];
      edges = [];

      // Fibonacci sphere distribution for balanced 3D geodesic structure
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2;
        const radiusAtY = Math.sqrt(1 - y * y);
        const theta = goldenAngle * i;
        const shell = i % 3 === 0 ? 1.15 : 0.92;
        vertices.push({
          x: Math.cos(theta) * radiusAtY * shell,
          y: y * shell,
          z: Math.sin(theta) * radiusAtY * shell,
          hue: hues[i % hues.length],
          size: i % 4 === 0 ? 2.8 : 1.9,
        });
      }

      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const d = Math.hypot(
            vertices[i].x - vertices[j].x,
            vertices[i].y - vertices[j].y,
            vertices[i].z - vertices[j].z
          );
          if (d < 0.78) edges.push([i, j]);
        }
      }
    };

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      pointer.nx += (pointer.targetNx - pointer.nx) * 0.05;
      pointer.ny += (pointer.targetNy - pointer.ny) * 0.05;

      const rotY = angleY + pointer.nx * 0.55;
      const rotX = angleX + pointer.ny * 0.35;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Anchor 3D sphere subtly behind right-center on desktop, centered on mobile
      const cx = isMobile ? width * 0.5 : width * 0.66;
      const cy = isMobile ? height * 0.38 : height * 0.48;
      const radius = Math.min(width, height) * (isMobile ? 0.34 : 0.36);
      const fov = 3.2;

      const projected = vertices.map((v) => {
        const x1 = v.x * cosY - v.z * sinY;
        const z1 = v.z * cosY + v.x * sinY;
        const y2 = v.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + v.y * sinX;
        const perspective = fov / (fov + z2 + 1.4);
        return {
          sx: cx + x1 * radius * perspective,
          sy: cy + y2 * radius * perspective,
          z: z2,
          scale: perspective,
          hue: v.hue,
          size: v.size,
        };
      });

      // Subtle 3D tilted orbital ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.22 + pointer.nx * 0.12);
      ctx.scale(1, 0.34 + Math.abs(pointer.ny) * 0.08);
      ctx.strokeStyle = 'rgba(84, 217, 232, 0.14)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.28, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(128, 85, 232, 0.14)';
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Draw edges with depth-based alpha
      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const depth = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.04, Math.min(0.32, (1.2 - depth) * 0.16));
        ctx.strokeStyle = `rgba(${palette[a.hue]}, ${alpha})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Draw depth-sorted vertices
      const sorted = [...projected].sort((a, b) => b.z - a.z);
      for (const p of sorted) {
        const alpha = Math.max(0.2, Math.min(0.95, (1.4 - p.z) * 0.45));
        const r = p.size * p.scale * 1.35;
        ctx.fillStyle = `rgba(${palette[p.hue]}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle traveling light pulse along orbital path
      if (!prefersReduced) {
        const pulseA = time * 0.00055;
        const px = cx + Math.cos(pulseA) * radius * 1.28;
        const py = cy + Math.sin(pulseA) * radius * 1.28 * 0.34;
        ctx.fillStyle = 'rgba(84, 217, 232, 0.75)';
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    initGeometry();

    if (prefersReduced) {
      renderFrame(0);
      const onResize = () => {
        initGeometry();
        renderFrame(0);
      };
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    const onMove = (e: MouseEvent) => {
      if (isMobile) return;
      pointer.targetNx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetNy = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('resize', initGeometry);
    window.addEventListener('mousemove', onMove, { passive: true });

    const loop = (t: number) => {
      angleY += 0.0022;
      renderFrame(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', initGeometry);
      window.removeEventListener('mousemove', onMove);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
    />
  );
};
