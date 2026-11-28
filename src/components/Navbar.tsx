import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Command, Download, Menu, Moon, Music2, Sun, Terminal, X } from 'lucide-react';
import { PROFILE, STATUS_WIDGET } from '../data/portfolio';
import { LUX_EASE } from './MotionPrimitives';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'live-lab', label: 'Live Lab' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  onOpenCmd: () => void;
  onOpenTerminal: () => void;
  recruiterMode: boolean;
  onToggleRecruiter: () => void;
  isLightTheme: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCmd,
  onOpenTerminal,
  recruiterMode,
  onToggleRecruiter,
  isLightTheme,
  onToggleTheme,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [istShort, setIstShort] = useState('--:--');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const tick = () => {
      setIstShort(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
      );
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (recruiterMode) return;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [recruiterMode]);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[80] bg-gradient-to-r from-[#8055E8] via-[#4A8DFF] to-[#54D9E8]"
      />

      <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-5 lg:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-[1440px] flex items-center justify-between gap-2 rounded-full px-3.5 sm:px-5 py-2 backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? 'bg-[#080810]/90 border border-[#F5F5FA]/14 shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
              : 'bg-[#080810]/70 border border-[#F5F5FA]/[0.1] shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          }`}
        >
          {/* Brand + Live Status / Local Time Pill */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#home"
              onClick={() => recruiterMode && onToggleRecruiter()}
              className="group flex items-center gap-2 text-sm font-semibold tracking-tight text-[#F5F5FA]"
              aria-label="Reshma T Home"
            >
              <span className="grid place-items-center w-8 h-8 rounded-full font-display text-xs font-bold border border-[#8055E8]/55 bg-gradient-to-br from-[#8055E8]/30 to-[#54D9E8]/15 text-[#F5F5FA] transition-transform duration-300 group-hover:scale-105">
                RT
              </span>
              <span className="font-display text-[15px] tracking-tight text-[#F5F5FA]">
                Reshma <span className="text-[#54D9E8]">T</span>
              </span>
            </a>

            <div
              className="hidden 2xl:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101226]/85 border border-[#F5F5FA]/10 text-[11px] font-mono-code text-[#F5F5FA]/75"
              title={`${STATUS_WIDGET.availability} · Listening: ${STATUS_WIDGET.listeningTo}`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{istShort} IST</span>
              <span className="text-[#F5F5FA]/35">·</span>
              <Music2 className="w-3 h-3 text-[#54D9E8]" />
              <span className="truncate max-w-[130px]">{STATUS_WIDGET.listeningTo}</span>
            </div>
          </div>

          {/* Desktop Nav */}
          {!recruiterMode && (
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-0.5 overflow-x-auto">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`relative px-2 py-1.5 text-[11.5px] font-medium rounded-full transition-colors duration-200 whitespace-nowrap ${
                      isActive ? 'text-[#F5F5FA]' : 'text-[#F5F5FA]/75 hover:text-[#F5F5FA]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navActivePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#F5F5FA]/[0.11] border border-[#F5F5FA]/15 -z-10"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </nav>
          )}

          {/* Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenTerminal}
              title="Open Interactive CLI Terminal"
              aria-label="Open interactive terminal mode"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-mono-code bg-[#F5F5FA]/[0.05] border border-[#F5F5FA]/14 text-[#54D9E8] hover:border-[#54D9E8] transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">CLI</span>
            </button>

            <button
              type="button"
              onClick={onToggleRecruiter}
              aria-pressed={recruiterMode}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                recruiterMode
                  ? 'bg-[#54D9E8]/20 border-[#54D9E8] text-[#54D9E8]'
                  : 'bg-[#F5F5FA]/[0.05] border-[#F5F5FA]/14 text-[#F5F5FA]/85 hover:border-[#54D9E8]/50'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Recruiter view</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLightTheme ? 'Switch to dark mode' : 'Switch to light mode'}
              title={isLightTheme ? 'Dark Mode' : 'Light Mode'}
              className="grid place-items-center w-8 h-8 rounded-full bg-[#F5F5FA]/[0.05] border border-[#F5F5FA]/12 text-[#F5F5FA]/80 hover:border-[#54D9E8]/50 hover:text-[#54D9E8] transition-colors cursor-pointer"
            >
              {isLightTheme ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={onOpenCmd}
              className="hidden md:grid place-items-center w-8 h-8 rounded-full text-xs text-[#F5F5FA]/75 bg-[#F5F5FA]/[0.05] border border-[#F5F5FA]/12 hover:border-[#54D9E8]/45 hover:text-[#F5F5FA] transition-colors cursor-pointer"
              aria-label="Open quick navigation (Ctrl+K)"
              title="Command Palette (Ctrl+K)"
            >
              <Command className="w-3.5 h-3.5 text-[#54D9E8]" />
            </button>

            <a
              href={PROFILE.resumePath}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#080810] bg-[#F5F5FA] hover:bg-[#54D9E8] transition-colors duration-200"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Resume</span>
            </a>

            {!recruiterMode && (
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden grid place-items-center w-8 h-8 rounded-full bg-[#F5F5FA]/[0.06] border border-[#F5F5FA]/12 text-[#F5F5FA] cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && !recruiterMode && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: LUX_EASE }}
            className="fixed inset-x-4 top-20 z-50 rounded-2xl bg-[#0C0D1A]/95 backdrop-blur-2xl border border-[#F5F5FA]/12 p-4 shadow-2xl lg:hidden"
          >
            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeId === item.id
                      ? 'bg-[#8055E8]/20 text-[#F5F5FA]'
                      : 'text-[#F5F5FA]/75 hover:bg-[#F5F5FA]/5'
                  }`}
                >
                  <span>{item.label}</span>
                  {activeId === item.id && <span className="w-1.5 h-1.5 rounded-full bg-[#54D9E8]" />}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
