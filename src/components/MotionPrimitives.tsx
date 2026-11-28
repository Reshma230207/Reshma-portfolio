import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export const LUX_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  tilt?: boolean;
  className?: string;
}

/**
 * Glassmorphic surface with desktop-only cursor spotlight and optional subtle 3D tilt.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  tilt = false,
  className = '',
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [transform, setTransform] = useState<string>('');

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--spot-x', `${x}px`);
      el.style.setProperty('--spot-y', `${y}px`);
      if (tilt && !prefersReduced) {
        const rx = ((y / rect.height) - 0.5) * -4.5;
        const ry = ((x / rect.width) - 0.5) * 4.5;
        setTransform(`perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`);
      }
    }
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (tilt) setTransform('');
    onMouseLeave?.(e);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={tilt && transform ? { transform, transition: 'transform 0.2s ease-out' } : undefined}
      className={`lux-card spotlight-surface transition-colors duration-300 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic pointer attraction wrapper for desktop primary actions.
 */
export const MagneticWrapper: React.FC<MagneticProps> = ({
  children,
  className = '',
  strength = 0.22,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 22 });
  const springY = useSpring(y, { stiffness: 280, damping: 22 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface CounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
}

export const AnimatedCounter: React.FC<CounterProps> = ({ value, decimals = 0, suffix = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value.toFixed(decimals) : (0).toFixed(decimals));

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(value.toFixed(decimals));
      return;
    }
    const start = performance.now();
    const duration = 1150;
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay((value * eased).toFixed(decimals));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, decimals, prefersReduced]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
};

interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: string;
  highlight: string;
  subtitle?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  kicker,
  title,
  highlight,
  subtitle,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: LUX_EASE }}
      className="mb-12 md:mb-16"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono-code text-xs tracking-[0.18em] uppercase text-[#54D9E8]/90">
          {index} · {kicker}
        </span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: LUX_EASE }}
          className="h-px flex-1 max-w-[100px] origin-left bg-gradient-to-r from-[#54D9E8]/50 to-transparent"
        />
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#F5F5FA]">
        {title}{' '}
        <span className="bg-gradient-to-r from-[#54D9E8] via-[#4A8DFF] to-[#8055E8] bg-clip-text text-transparent">
          {highlight}
        </span>
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base md:text-lg text-[#F5F5FA]/65 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

