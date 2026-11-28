import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { PROFILE, PROJECTS, RESEARCH_TOPICS } from '../data/portfolio';
import { LUX_EASE } from './MotionPrimitives';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (id: number) => void;
  onCopyEmail: () => void;
  onToggleTheme: () => void;
  isLightTheme: boolean;
  onOpenTerminal: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
  onToggleTheme,
  isLightTheme,
  onOpenTerminal,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const actions = useMemo(
    () => [
      { label: 'Home', tag: 'Section', run: () => (window.location.hash = '#home') },
      { label: 'About & Role Fit', tag: 'Section', run: () => (window.location.hash = '#about') },
      { label: 'Skills & Radar', tag: 'Section', run: () => (window.location.hash = '#skills') },
      { label: 'Live ML Lab (KNN Playground)', tag: 'Interactive', run: () => (window.location.hash = '#live-lab') },
      { label: 'Projects (01–11)', tag: 'Section', run: () => (window.location.hash = '#projects') },
      { label: 'Research & Publications', tag: 'Section', run: () => (window.location.hash = '#research') },
      { label: 'Experience', tag: 'Section', run: () => (window.location.hash = '#experience') },
      { label: 'Certifications & Education', tag: 'Section', run: () => (window.location.hash = '#certifications') },
      { label: 'Contact', tag: 'Section', run: () => (window.location.hash = '#contact') },
      { label: 'Open Interactive Terminal (CLI Mode)', tag: 'Mode', run: onOpenTerminal },
      {
        label: isLightTheme ? 'Switch to Dark Luxury Mode' : 'Switch to Light Mode',
        tag: 'Theme',
        run: onToggleTheme,
      },
      { label: `Copy Email (${PROFILE.email})`, tag: 'Action', run: onCopyEmail },
      {
        label: 'Open GitHub Profile',
        tag: 'Link',
        run: () => window.open(PROFILE.github, '_blank', 'noopener'),
      },
      {
        label: 'Open LinkedIn Profile',
        tag: 'Link',
        run: () => window.open(PROFILE.linkedin, '_blank', 'noopener'),
      },
      {
        label: 'Open Resume PDF',
        tag: 'Action',
        run: () => window.open(PROFILE.resumePath, '_blank', 'noopener'),
      },
      ...RESEARCH_TOPICS.map((r) => ({
        label: `${r.code}: ${r.title}`,
        tag: 'Research',
        run: () => (window.location.hash = '#research'),
      })),
      ...PROJECTS.map((p) => ({
        label: `${String(p.id).padStart(2, '0')}: ${p.title}`,
        tag: 'Project',
        run: () => onSelectProject(p.id),
      })),
    ],
    [onCopyEmail, onSelectProject, onToggleTheme, isLightTheme, onOpenTerminal]
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.tag}`.toLowerCase().includes(q));
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[98] grid place-items-start justify-center pt-[12vh] px-4 bg-[#080810]/80 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: LUX_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[#101226] border border-[#F5F5FA]/16 shadow-[0_32px_90px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#F5F5FA]/10">
              <Search className="w-4 h-4 text-[#54D9E8]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, toggle theme, open CLI, or search projects…"
                className="flex-1 bg-transparent text-sm text-[#F5F5FA] placeholder:text-[#F5F5FA]/40 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="font-mono-code text-[11px] px-2 py-1 rounded-md bg-[#080810] border border-[#F5F5FA]/12 text-[#F5F5FA]/65 cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="text-xs text-[#F5F5FA]/50 p-4 text-center">No matching commands.</p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={`${item.tag}-${item.label}`}
                    type="button"
                    onClick={() => {
                      onClose();
                      item.run();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm text-[#F5F5FA]/85 hover:bg-[#8055E8]/22 hover:text-[#F5F5FA] transition-colors cursor-pointer"
                  >
                    <span className="truncate">{item.label}</span>
                    <span className="font-mono-code text-[11px] text-[#54D9E8] shrink-0">
                      {item.tag}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
