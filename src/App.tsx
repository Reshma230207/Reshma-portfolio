import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsConstellation } from './components/SkillsConstellation';
import { LiveLabSection } from './components/LiveLabSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchSection } from './components/ResearchSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { CommandPalette } from './components/CommandPalette';
import { TerminalModal } from './components/TerminalModal';
import { CustomCursor } from './components/CustomCursor';
import { ResumeChatbot } from './components/ResumeChatbot';
import { RecruiterView } from './components/RecruiterView';
import { PROFILE } from './data/portfolio';

export const App: React.FC = () => {
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email} to clipboard`);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, [showToast]);

  const handleToggleTheme = useCallback(() => {
    setIsLightTheme((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('light', next);
      showToast(next ? 'Light Mode enabled' : 'Dark Luxury Mode enabled');
      return next;
    });
  }, [showToast]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === 'Escape') {
        if (cmdOpen) setCmdOpen(false);
        if (terminalOpen) setTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cmdOpen, terminalOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080810] text-[#F5F5FA]">
        <CustomCursor />

        <div aria-hidden="true" className="fixed inset-0 pointer-events-none lux-grid z-0" />
        <div aria-hidden="true" className="fixed inset-0 pointer-events-none lux-noise z-[1]" />
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(960px_540px_at_80%_-8%,rgba(128,85,232,0.16),transparent_65%),radial-gradient(760px_480px_at_12%_45%,rgba(74,141,255,0.08),transparent_60%),radial-gradient(760px_480px_at_85%_82%,rgba(84,217,232,0.08),transparent_60%)]"
        />

        <Navbar
          onOpenCmd={() => setCmdOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
          recruiterMode={recruiterMode}
          onToggleRecruiter={() => setRecruiterMode((v) => !v)}
          isLightTheme={isLightTheme}
          onToggleTheme={handleToggleTheme}
        />

        {recruiterMode ? (
          <main className="relative z-10">
            <RecruiterView
              onExitRecruiter={() => setRecruiterMode(false)}
              onCopyEmail={handleCopyEmail}
            />
          </main>
        ) : (
          <main className="relative z-10">
            <HeroSection onCopyEmail={handleCopyEmail} />

            <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
              <div className="h-px bg-gradient-to-r from-transparent via-[#F5F5FA]/14 to-transparent" />
            </div>

            <AboutSection onSelectProject={(id) => setActiveProjectId(id)} />

            <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
              <div className="h-px bg-gradient-to-r from-transparent via-[#8055E8]/35 to-transparent" />
            </div>

            <SkillsConstellation onSelectProject={(id) => setActiveProjectId(id)} />

            <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
              <div className="h-px bg-gradient-to-r from-transparent via-[#54D9E8]/35 to-transparent" />
            </div>

            <LiveLabSection />

            <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
              <div className="h-px bg-gradient-to-r from-transparent via-[#4A8DFF]/35 to-transparent" />
            </div>

            <ProjectsSection
              activeProjectId={activeProjectId}
              onOpenProject={(id) => setActiveProjectId(id)}
              onCloseProject={() => setActiveProjectId(null)}
            />

            <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
              <div className="h-px bg-gradient-to-r from-transparent via-[#4A8DFF]/30 to-transparent" />
            </div>

            <ResearchSection />

            <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
              <div className="h-px bg-gradient-to-r from-transparent via-[#8055E8]/30 to-transparent" />
            </div>

            <ExperienceSection />

            <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
              <div className="h-px bg-gradient-to-r from-transparent via-[#F5F5FA]/12 to-transparent" />
            </div>

            <CredentialsSection />

            <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
              <div className="h-px bg-gradient-to-r from-transparent via-[#8055E8]/35 to-transparent" />
            </div>

            <ContactSection onCopyEmail={handleCopyEmail} onOpenCmd={() => setCmdOpen(true)} />
          </main>
        )}

        <CommandPalette
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          onSelectProject={(id) => {
            setRecruiterMode(false);
            setActiveProjectId(id);
          }}
          onCopyEmail={handleCopyEmail}
          onToggleTheme={handleToggleTheme}
          isLightTheme={isLightTheme}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <TerminalModal
          open={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          onSelectProject={(id) => {
            setRecruiterMode(false);
            setActiveProjectId(id);
          }}
        />

        <ResumeChatbot />

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-20 right-6 z-[100] px-4 py-3 rounded-xl bg-[#101226]/95 border border-[#54D9E8]/45 text-xs sm:text-sm font-medium text-[#54D9E8] shadow-2xl backdrop-blur-xl"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default App;
