import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Download, GraduationCap, Mail, Sparkles } from 'lucide-react';
import { EXPERIENCE, HERO, PROFILE, PROJECTS } from '../data/portfolio';
import { LUX_EASE } from './MotionPrimitives';

interface RecruiterViewProps {
  onExitRecruiter: () => void;
  onCopyEmail: () => void;
}

/**
 * Single-screen concise executive portfolio view for technical recruiters.
 */
export const RecruiterView: React.FC<RecruiterViewProps> = ({
  onExitRecruiter,
  onCopyEmail,
}) => {
  const topProjects = PROJECTS.filter((p) => !p.isConcept).slice(0, 3);
  const stackChips = [
    'Python',
    'PyTorch',
    'TensorFlow',
    'Scikit-learn',
    'Pandas',
    'NLP',
    'Ollama (Phi-3)',
    'Flask',
    'Node.js',
    'Express.js',
    'MySQL',
    'C++',
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: LUX_EASE }}
      className="relative z-10 min-h-screen pt-24 pb-12 px-5 sm:px-8 lg:px-12 flex items-center"
    >
      <div className="mx-auto w-full max-w-6xl lux-card rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6">
        {/* Top Row: Name, Role, Summary, CTAs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#F5F5FA]/10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-xs px-3 py-1 rounded-full bg-[#54D9E8]/15 border border-[#54D9E8]/40 text-[#54D9E8]">
                <Sparkles className="w-3.5 h-3.5" />
                {HERO.availabilityBadge}
              </span>
              <span className="font-mono-code text-xs text-[#F5F5FA]/70">
                CGPA {PROFILE.cgpa} / {PROFILE.cgpaScale}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold text-[#F5F5FA]">
              {PROFILE.name} —{' '}
              <span className="text-[#54D9E8]">{PROFILE.roleTitle}</span>
            </h1>
            <p className="text-sm sm:text-base text-[#F5F5FA]/80">
              {PROFILE.degree} at {PROFILE.college} ({PROFILE.shortCollege}). Building practical ML,
              agentic AI, and full-stack analytics applications.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={PROFILE.resumePath}
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-[#080810] bg-[#F5F5FA] hover:bg-[#54D9E8] transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-[#F5F5FA] bg-gradient-to-r from-[#8055E8] to-[#4A8DFF] cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact ({PROFILE.email})</span>
            </button>
          </div>
        </div>

        {/* Middle Grid: Top 3 Projects + Internships & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-mono-code text-xs uppercase tracking-wider text-[#54D9E8]">
              Top 3 Projects
            </h2>
            <div className="grid gap-3">
              {topProjects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-[#080810]/75 border border-[#F5F5FA]/10 p-4 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-semibold text-[#F5F5FA]">
                      {p.title}
                    </h3>
                    <span className="font-mono-code text-[11px] text-[#54D9E8] shrink-0">
                      {p.status}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#F5F5FA]/75">{p.result}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-2.5">
              <h2 className="font-mono-code text-xs uppercase tracking-wider text-[#8055E8] flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" /> Internships
              </h2>
              {EXPERIENCE.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl bg-[#080810]/75 border border-[#F5F5FA]/10 p-3.5"
                >
                  <div className="text-sm font-semibold text-[#F5F5FA]">
                    {exp.role} · {exp.company}
                  </div>
                  <div className="font-mono-code text-[11px] text-[#54D9E8] mt-0.5">
                    {exp.period} · {exp.location}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#080810]/75 border border-[#F5F5FA]/10 p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4 text-[#54D9E8]" />
                <div>
                  <div className="text-xs font-semibold text-[#F5F5FA]">{PROFILE.shortCollege}</div>
                  <div className="text-[11px] text-[#F5F5FA]/70">{PROFILE.duration}</div>
                </div>
              </div>
              <span className="font-mono-code text-xs font-semibold text-[#54D9E8]">
                {PROFILE.cgpa} CGPA
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Stack Chips + Exit Button */}
        <div className="pt-4 border-t border-[#F5F5FA]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {stackChips.map((chip) => (
              <span
                key={chip}
                className="font-mono-code text-[11px] px-2.5 py-1 rounded-lg bg-[#080810] border border-[#F5F5FA]/12 text-[#F5F5FA]/80"
              >
                {chip}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={onExitRecruiter}
            className="text-xs font-medium text-[#54D9E8] hover:underline shrink-0 cursor-pointer"
          >
            Switch back to Full Portfolio →
          </button>
        </div>
      </div>
    </motion.section>
  );
};

