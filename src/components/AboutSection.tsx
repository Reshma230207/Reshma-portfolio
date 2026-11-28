import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Download,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { IMPACT_STATS, PROFILE, PROJECTS, ROLE_FIT_PROFILES, RoleFitProfile } from '../data/portfolio';
import { AnimatedCounter, LUX_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';

interface AboutSectionProps {
  onSelectProject: (id: number) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onSelectProject }) => {
  const [roleId, setRoleId] = useState<RoleFitProfile['id']>('ai-engineer');

  const activeRole = useMemo(
    () => ROLE_FIT_PROFILES.find((r) => r.id === roleId) ?? ROLE_FIT_PROFILES[0],
    [roleId]
  );

  const matchingProjects = useMemo(
    () => PROJECTS.filter((p) => activeRole.projectIds.includes(p.id)),
    [activeRole]
  );

  return (
    <section id="about" className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-12">
        <SectionHeading
          index="01"
          kicker="About & Role Fit"
          title="Curiosity &"
          highlight="Craft"
        />

        {/* Editorial Statement + Bio */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: LUX_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <blockquote className="lg:col-span-6">
            <p className="font-display text-2xl sm:text-3xl md:text-4xl font-medium leading-[1.2] tracking-tight text-[#F5F5FA]">
              &ldquo;Curiosity drives innovation.{' '}
              <span className="bg-gradient-to-r from-[#54D9E8] via-[#4A8DFF] to-[#8055E8] bg-clip-text text-transparent">
                Code turns ideas into reality.
              </span>
              &rdquo;
            </p>
          </blockquote>

          <div className="lg:col-span-6 space-y-4 text-sm sm:text-base text-[#F5F5FA]/75 leading-relaxed">
            <p>
              I&apos;m <strong className="text-[#F5F5FA]">{PROFILE.name}</strong>, a third-year B.Tech
              CSE (AI &amp; Data Analytics) student at{' '}
              <strong className="text-[#F5F5FA]">{PROFILE.college} ({PROFILE.shortCollege})</strong>.
            </p>
            <p>
              Starting with no prior coding background, I have built voice-enabled agentic AI
              assistants, NLP &amp; data-mining pipelines, and full-stack web applications—focused
              on turning ideas into practical, dependable software.
            </p>
          </div>
        </motion.div>

        {/* Clean 4-Metric Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {IMPACT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: LUX_EASE }}
            >
              <SpotlightCard className="h-full rounded-2xl p-6 flex flex-col justify-between gap-2">
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#54D9E8]">
                  {typeof stat.numericValue === 'number' ? (
                    <AnimatedCounter value={stat.numericValue} />
                  ) : (
                    stat.value
                  )}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#F5F5FA]">{stat.label}</div>
                  <div className="text-xs text-[#F5F5FA]/60 mt-1">{stat.detail}</div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Interactive MNC Role-Fit Switcher */}
        <SpotlightCard className="rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#F5F5FA]/10">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-xs uppercase tracking-wider text-[#54D9E8]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Interactive Hiring Lens</span>
              </span>
              <h3 className="text-lg sm:text-xl font-semibold text-[#F5F5FA]">
                Inspect Fit by Target Role
              </h3>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Target engineering roles">
              {ROLE_FIT_PROFILES.map((role) => {
                const active = role.id === activeRole.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setRoleId(role.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#8055E8] to-[#4A8DFF] text-[#F5F5FA] shadow-[0_8px_22px_rgba(128,85,232,0.35)]'
                        : 'bg-[#080810]/70 border border-[#F5F5FA]/12 text-[#F5F5FA]/75 hover:text-[#F5F5FA]'
                    }`}
                  >
                    {role.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: LUX_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-[#54D9E8]">{activeRole.headline}</h4>
                  <p className="mt-1.5 text-sm text-[#F5F5FA]/75 leading-relaxed">
                    {activeRole.summary}
                  </p>
                </div>
                <ul className="space-y-2">
                  {activeRole.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#F5F5FA]/80">
                      <CheckCircle2 className="w-4 h-4 text-[#54D9E8] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div>
                  <span className="block font-mono-code text-[11px] uppercase tracking-wider text-[#F5F5FA]/55 mb-2">
                    Relevant Projects (Click to Open)
                  </span>
                  <div className="grid gap-2">
                    {matchingProjects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onSelectProject(p.id)}
                        className="group flex items-center justify-between gap-2 text-left px-3.5 py-2.5 rounded-xl bg-[#080810]/75 border border-[#F5F5FA]/10 hover:border-[#54D9E8]/55 transition-colors cursor-pointer"
                      >
                        <span className="text-xs sm:text-sm font-medium text-[#F5F5FA] group-hover:text-[#54D9E8] truncate">
                          {String(p.id).padStart(2, '0')} · {p.shortTitle}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#54D9E8] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {activeRole.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code text-[11px] px-2.5 py-1 rounded-lg bg-[#080810] border border-[#F5F5FA]/12 text-[#F5F5FA]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </SpotlightCard>

        {/* Bento Bottom Row: Institution + Chennai Map Pin + Coursework + Downloadable Resume Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <SpotlightCard className="md:col-span-4 rounded-3xl p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono-code text-[11px] text-[#8055E8]">INSTITUTION</span>
                <h3 className="text-base font-semibold text-[#F5F5FA] mt-1">
                  {PROFILE.college} ({PROFILE.shortCollege})
                </h3>
                <p className="text-xs text-[#F5F5FA]/70 mt-1">{PROFILE.degree}</p>
              </div>
              <GraduationCap className="w-5 h-5 text-[#8055E8] shrink-0" />
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#F5F5FA]/10 font-mono-code text-xs">
              <span className="text-[#F5F5FA]/60">{PROFILE.duration}</span>
              <span className="text-[#54D9E8] font-semibold">CGPA {PROFILE.cgpa}</span>
            </div>
          </SpotlightCard>

          {/* Interactive City Map Pin Card (Chennai, India) */}
          <SpotlightCard className="md:col-span-4 rounded-3xl p-6 flex flex-col justify-between gap-4 overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[11px] text-[#54D9E8]">LOCATION</span>
              <span className="font-mono-code text-[10.5px] text-[#F5F5FA]/55">13.08° N · 80.27° E</span>
            </div>
            <div className="relative h-20 rounded-2xl bg-[#080810]/85 border border-[#F5F5FA]/10 overflow-hidden flex items-center justify-center">
              <svg viewBox="0 0 240 80" className="absolute inset-0 w-full h-full opacity-35" aria-hidden="true">
                <path d="M0 22 H240 M0 54 H240 M50 0 V80 M120 0 V80 M190 0 V80" stroke="#54D9E8" strokeOpacity="0.35" strokeWidth="1" />
                <circle cx="120" cy="40" r="24" fill="none" stroke="#8055E8" strokeOpacity="0.6" strokeDasharray="3 3" />
              </svg>
              <div className="relative flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101226]/90 border border-[#54D9E8]/45 text-xs font-medium text-[#F5F5FA]">
                <MapPin className="w-3.5 h-3.5 text-[#54D9E8]" />
                <span>Chennai, Tamil Nadu</span>
              </div>
            </div>
            <a
              href={PROFILE.resumePath}
              download
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#F5F5FA] text-[#080810] hover:bg-[#54D9E8] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume (PDF)</span>
            </a>
          </SpotlightCard>

          <SpotlightCard className="md:col-span-4 rounded-3xl p-6 space-y-3">
            <div className="flex items-center gap-2 font-mono-code text-[11px] text-[#4A8DFF]">
              <BookOpen className="w-4 h-4" />
              <span>CORE COURSEWORK</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROFILE.coursework.map((course) => (
                <span
                  key={course}
                  className="px-2.5 py-1 rounded-full text-[11.5px] bg-[#080810]/75 border border-[#F5F5FA]/10 text-[#F5F5FA]/80"
                >
                  {course}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
