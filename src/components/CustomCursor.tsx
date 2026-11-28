import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Non-intrusive desktop pointer follower that expands into a "View Case Study"
 * pill badge only when hovering over project cards ([data-cursor="case-study"]).
 */
export const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [badgeLabel, setBadgeLabel] = useState<string | null>(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 450, damping: 34 });
  const y = useSpring(rawY, { stiffness: 450, damping: 34 });

  useEffect(() => {
    if (prefersReduced) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!fine.matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const card = target?.closest('[data-cursor="case-study"]');
      setBadgeLabel(card ? 'View Case Study' : null);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, rawX, rawY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="fixed top-0 left-0 z-[110] pointer-events-none -translate-x-1/2 -translate-y-1/2"
    >
      {badgeLabel ? (
        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="px-3.5 py-1.5 rounded-full bg-[#54D9E8] text-[#080810] font-mono-code text-[11px] font-bold tracking-wide shadow-[0_8px_24px_rgba(84,217,232,0.45)] whitespace-nowrap"
        >
          {badgeLabel}
        </motion.div>
      ) : (
        <div className="w-2.5 h-2.5 rounded-full bg-[#54D9E8]/80 ring-4 ring-[#8055E8]/20 transition-transform duration-150" />
      )}
    </motion.div>
  );
};

