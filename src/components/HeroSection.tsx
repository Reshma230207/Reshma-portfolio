import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { HERO, PROFILE } from '../data/portfolio';
import { LUX_EASE, MagneticWrapper } from './MotionPrimitives';
import { NeuralCanvas } from './NeuralCanvas';

interface HeroSectionProps {
  onCopyEmail: () => void;
}

const cleanValue = (val: string, fallback: string) => (val.includes('{{') ? fallback : val);

export const HeroSection: React.FC<HeroSectionProps> = ({ onCopyEmail }) => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleHeroMouse = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: ny * -5, ry: nx * 6 });
  };

  const nowBuilding = cleanValue(HERO.now.building, 'Agentic AI & ML Pipelines');
  const nowLearning = cleanValue(HERO.now.learning, 'LLM Systems & Deep Learning');

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleHeroMouse}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-12 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(128,85,232,0.16),transparent_65%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-12%] left-[-8%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(84,217,232,0.1),transparent_65%)] blur-3xl"
      />

      <NeuralCanvas />

      <div className="relative z-10 mx-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Editorial Typography */}
        <motion.div
          style={prefersReduced ? undefined : { y: textY }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: LUX_EASE }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#101226]/80 border border-[#54D9E8]/25 text-[#F5F5FA]/90 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#54D9E8] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#54D9E8]" />
            </span>
            <span>{HERO.availabilityBadge}</span>
          </motion.div>

          {/* Headline */}
          <div className="space-y-3">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: LUX_EASE }}
              className="text-sm sm:text-base text-[#F5F5FA]/75 font-medium"
            >
              {PROFILE.name} · B.Tech CSE (AI &amp; DA), {PROFILE.shortCollege}
            </motion.p>

            <h1 className="text-3xl sm:text-5xl xl:text-[3.5rem] font-semibold tracking-tight leading-[1.08] text-[#F5F5FA]">
              {HERO.headlineWords.map((word, idx) => (
                <span key={`${word.text}-${idx}`} className="inline-block overflow-hidden mr-[0.23em] pb-1">
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.1 + idx * 0.035,
                      ease: LUX_EASE,
                    }}
                    className={`inline-block ${
                      word.accent
                        ? 'bg-gradient-to-r from-[#54D9E8] via-[#4A8DFF] to-[#8055E8] bg-clip-text text-transparent'
                        : ''
                    }`}
                  >
                    {word.text}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: LUX_EASE }}
            className="font-mono-code text-xs sm:text-sm text-[#54D9E8]"
          >
            {HERO.proofLine}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: LUX_EASE }}
            className="text-xs sm:text-sm text-[#F5F5FA]/75 leading-relaxed border-l-2 border-[#8055E8]/70 pl-4"
          >
            <span className="text-[#F5F5FA] font-medium">Now:</span> Building{' '}
            <span className="text-[#F5F5FA]/90">{nowBuilding}</span> · Learning{' '}
            <span className="text-[#F5F5FA]/90">{nowLearning}</span> · Targeting{' '}
            <span className="text-[#54D9E8]">{HERO.now.targeting}</span>
          </motion.p>

          {/* Clean Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48, ease: LUX_EASE }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <MagneticWrapper>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold text-[#F5F5FA] bg-gradient-to-r from-[#8055E8] to-[#4A8DFF] shadow-[0_12px_36px_rgba(128,85,232,0.34)] hover:shadow-[0_16px_44px_rgba(84,217,232,0.3)] transition-shadow duration-300"
              >
                <span>{HERO.primaryCta}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </MagneticWrapper>

            <a
              href={PROFILE.resumePath}
              download
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-medium text-[#F5F5FA] bg-[#F5F5FA]/[0.06] border border-[#F5F5FA]/14 hover:border-[#F5F5FA]/35 transition-colors"
            >
              {HERO.secondaryCta}
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-full text-sm font-medium text-[#F5F5FA]/75 hover:text-[#54D9E8] transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#54D9E8]" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy Email'}</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.56 }}
            className="flex flex-wrap items-center gap-6 pt-1 text-xs sm:text-sm text-[#F5F5FA]/65"
          >
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#54D9E8] transition-colors"
            >
              LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#54D9E8] transition-colors"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-[#54D9E8] transition-colors">
              {PROFILE.email}
            </a>
          </motion.div>
        </motion.div>

        {/* Right: 3D Multi-Plane Solo Portrait + X-Ray Blueprint HUD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: LUX_EASE }}
          style={prefersReduced ? undefined : { y: photoY }}
          className="lg:col-span-5"
        >
          <div
            style={
              prefersReduced
                ? undefined
                : {
                    transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    transition: 'transform 0.25s ease-out',
                  }
            }
            className="relative mx-auto max-w-[380px] preserve-3d"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[32px] bg-gradient-to-tr from-[#8055E8]/26 via-[#4A8DFF]/14 to-[#54D9E8]/24 blur-2xl opacity-85"
            />

            <div className="relative overflow-hidden rounded-[26px] border border-[#F5F5FA]/14 bg-[#0B0C16] shadow-[0_36px_90px_rgba(0,0,0,0.72)] preserve-3d">
              <div className="relative aspect-[4/4.3] overflow-hidden bg-[#080810] preserve-3d">
                <img
                  src={PROFILE.backdropPath}
                  alt=""
                  aria-hidden="true"
                  style={
                    prefersReduced
                      ? undefined
                      : {
                          transform: `translate3d(${tilt.ry * -1.4}px, ${tilt.rx * 1.4}px, 0) scale(1.08)`,
                          transition: 'transform 0.25s ease-out',
                        }
                  }
                  className="absolute inset-0 w-full h-full object-cover blur-[2px] brightness-[0.82]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_52%_45%,rgba(84,217,232,0.18),rgba(128,85,232,0.1)_48%,rgba(8,8,16,0.45)_100%)]"
                />
                <img
                  src={PROFILE.photoPath}
                  alt="Reshma T portrait"
                  style={
                    prefersReduced
                      ? undefined
                      : {
                          transform: `translate3d(${tilt.ry * 0.9}px, ${tilt.rx * -0.9}px, 24px) scale(1.01)`,
                          transition: 'transform 0.25s ease-out',
                        }
                  }
                  className="relative z-10 w-full h-full object-cover object-bottom drop-shadow-[0_14px_30px_rgba(0,0,0,0.7)]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-16 z-20 bg-gradient-to-t from-[#0B0C16] via-[#0B0C16]/45 to-transparent"
                />
              </div>

              <div className="px-5 py-4 flex items-center justify-between gap-3 bg-[#0B0C16] border-t border-[#F5F5FA]/8">
                <div>
                  <p className="font-display text-base font-semibold text-[#F5F5FA]">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-[#F5F5FA]/65">{PROFILE.college}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-display text-sm font-semibold text-[#54D9E8]">
                    {PROFILE.cgpa} CGPA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="relative z-10 mx-auto mt-10 inline-flex flex-col items-center gap-1.5 text-[#F5F5FA]/50 hover:text-[#54D9E8] transition-colors"
        aria-label="Scroll to About"
      >
        <span className="text-[11px] uppercase tracking-[0.22em]">Scroll</span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-[#54D9E8]" />
        </motion.span>
      </motion.a>
    </section>
  );
};
