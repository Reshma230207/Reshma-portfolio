import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  RESEARCH_TOPICS,
  SKILL_NODES,
} from '../data/portfolio';
import { LUX_EASE } from './MotionPrimitives';

interface TerminalModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (id: number) => void;
}

interface LogEntry {
  cmd?: string;
  lines: string[];
  accent?: boolean;
}

const QUICK_CMDS = ['help', 'about', 'projects', 'skills', 'research', 'experience', 'contact', 'clear'];

export const TerminalModal: React.FC<TerminalModalProps> = ({
  open,
  onClose,
  onSelectProject,
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<LogEntry[]>([
    {
      lines: [
        `Reshma T Interactive CLI v2.0 — ${PROFILE.college} (${PROFILE.shortCollege})`,
        'Type "help" or click any quick command below to explore.',
      ],
      accent: true,
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    let lines: string[] = [];
    if (cmd === 'help') {
      lines = [
        'Available commands:',
        '  about       — Education, CGPA, and AI Engineer background',
        '  projects    — List all 11 projects (type "open 1" to open case study)',
        '  skills      — Technical stack & core CS concepts',
        '  research    — Research & Publications summary',
        '  experience  — Internships & certifications',
        '  contact     — Email, GitHub, LinkedIn & location',
        '  clear       — Clear terminal output',
        '  exit        — Close terminal',
      ];
    } else if (cmd === 'about') {
      lines = [
        `${PROFILE.name} | ${PROFILE.roleTitle}`,
        `${PROFILE.degree} @ ${PROFILE.college} (${PROFILE.shortCollege})`,
        `CGPA: ${PROFILE.cgpa}/${PROFILE.cgpaScale} | ${PROFILE.duration} | ${PROFILE.location}`,
        `Coursework: ${PROFILE.coursework.join(', ')}`,
      ];
    } else if (cmd === 'projects') {
      lines = [
        ...PROJECTS.map(
          (p) =>
            `[${String(p.id).padStart(2, '0')}] ${p.title} (${p.status}) — ${p.categories[0]}`
        ),
        'Tip: type "open 1" (or any 1..11) to open its Case Study modal.',
      ];
    } else if (cmd.startsWith('open ')) {
      const num = parseInt(cmd.replace('open ', '').trim(), 10);
      const found = PROJECTS.find((p) => p.id === num);
      if (found) {
        onClose();
        onSelectProject(found.id);
        return;
      }
      lines = [`Project "${num}" not found. Try 1 through 11.`];
    } else if (cmd === 'skills') {
      lines = SKILL_NODES.map((s) => `• ${s.name} [${s.category}]`);
    } else if (cmd === 'research') {
      lines = RESEARCH_TOPICS.map(
        (r) => `${r.code}: ${r.title} (${r.status}${r.year ? ` · ${r.year}` : ''})`
      );
    } else if (cmd === 'experience') {
      lines = [
        ...EXPERIENCE.map(
          (e) => `• ${e.role} @ ${e.company} (${e.period}) — ${e.projectTitle}`
        ),
        'Certifications:',
        ...CERTIFICATIONS.map((c) => `  - ${c.title} (${c.issuer}, ${c.year})`),
      ];
    } else if (cmd === 'contact') {
      lines = [
        `Email:    ${PROFILE.email}`,
        `GitHub:   ${PROFILE.github}`,
        `LinkedIn: ${PROFILE.linkedin}`,
        `Location: ${PROFILE.location}`,
      ];
    } else {
      lines = [`Command not recognized: "${cmd}". Type "help" for available commands.`];
    }

    setHistory((prev) => [...prev, { cmd: raw, lines }]);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[99] grid place-items-center p-4 bg-[#080810]/85 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Terminal Mode"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: LUX_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-2xl bg-[#090B14] border border-[#54D9E8]/35 shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#101226] border-b border-[#F5F5FA]/10">
              <div className="flex items-center gap-2.5 font-mono-code text-xs text-[#54D9E8]">
                <Terminal className="w-4 h-4" />
                <span>reshma@sret-ai:~$</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid place-items-center w-7 h-7 rounded-lg bg-[#080810] border border-[#F5F5FA]/12 text-[#F5F5FA]/80 hover:text-[#54D9E8] cursor-pointer"
                aria-label="Close terminal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Command Chips */}
            <div className="flex flex-wrap gap-1.5 px-4 py-2.5 border-b border-[#F5F5FA]/[0.07] bg-[#080810]/70">
              {QUICK_CMDS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => runCommand(c)}
                  className="font-mono-code text-[11px] px-2.5 py-1 rounded-md bg-[#101226] border border-[#F5F5FA]/12 text-[#54D9E8] hover:border-[#54D9E8] cursor-pointer"
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Terminal Output Log */}
            <div
              ref={scrollRef}
              className="h-80 overflow-y-auto p-4 font-mono-code text-xs sm:text-[13px] space-y-4"
            >
              {history.map((entry, idx) => (
                <div key={idx} className="space-y-1">
                  {entry.cmd && (
                    <div className="text-[#8055E8]">
                      <span className="text-[#54D9E8]">$</span> {entry.cmd}
                    </div>
                  )}
                  {entry.lines.map((line, lIdx) => (
                    <div
                      key={lIdx}
                      className={`whitespace-pre-wrap leading-relaxed ${
                        entry.accent ? 'text-[#54D9E8]' : 'text-[#F5F5FA]/85'
                      }`}
                    >
                      {line}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
                setInput('');
              }}
              className="flex items-center gap-2 px-4 py-3 border-t border-[#F5F5FA]/10 bg-[#080810]"
            >
              <span className="font-mono-code text-xs text-[#54D9E8]">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (help, about, projects, skills, open 1)…"
                aria-label="Terminal command input"
                className="flex-1 bg-transparent font-mono-code text-xs sm:text-sm text-[#F5F5FA] placeholder:text-[#F5F5FA]/40 focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

