import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  Maximize2,
  Trophy,
  X,
} from 'lucide-react';
import { CERTIFICATIONS, CertificationItem, EVENTS, PROFILE } from '../data/portfolio';
import { LUX_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';

export const CredentialsSection: React.FC = () => {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section id="certifications" className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-24">
        {/* Curated Certifications & Events */}
        <div>
          <SectionHeading
            index="07"
            kicker="Credentials"
            title="Certifications &"
            highlight="Achievements"
            subtitle="Curated industry certifications and technical milestones. Click any certificate plaque to inspect."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: LUX_EASE }}
              >
                <SpotlightCard
                  tilt
                  onClick={() => setActiveCert(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveCert(cert);
                    }
                  }}
                  className="group h-full rounded-3xl p-6 flex flex-col justify-between gap-5 cursor-pointer hover:border-[#54D9E8]/45"
                >
                  <div className="relative rounded-2xl p-5 bg-[#080810]/90 border border-[#F5F5FA]/[0.08] overflow-hidden">
                    <div
                      aria-hidden="true"
                      style={{
                        background: `radial-gradient(circle at 85% 15%, ${cert.accent}28, transparent 60%)`,
                      }}
                      className="absolute inset-0"
                    />
                    <div className="relative flex items-center justify-between mb-5">
                      <span
                        style={{ borderColor: `${cert.accent}55`, color: cert.accent }}
                        className="font-mono-code text-[11px] font-semibold px-2.5 py-1 rounded-full border bg-[#101226]/85"
                      >
                        {cert.issuer}
                      </span>
                      <Maximize2 className="w-4 h-4 text-[#F5F5FA]/35 group-hover:text-[#54D9E8] transition-colors" />
                    </div>
                    <h3 className="relative text-lg font-semibold text-[#F5F5FA] leading-snug">
                      {cert.title}
                    </h3>
                    <div className="relative mt-4 pt-3 border-t border-[#F5F5FA]/[0.08] flex items-center justify-between text-[11px] font-mono-code text-[#F5F5FA]/50">
                      <span>{PROFILE.name}</span>
                      <span className="text-[#54D9E8]">{cert.year}</span>
                    </div>
                  </div>

                  <p className="text-sm text-[#F5F5FA]/65 leading-relaxed">
                    {cert.credentialSummary}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* Technical Events */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <Trophy className="w-4 h-4 text-[#8055E8]" />
              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5F5FA]">
                Technical Events, Hackathons &amp; Research
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EVENTS.map((ev, idx) => (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: LUX_EASE }}
                >
                  <SpotlightCard className="h-full rounded-2xl p-5 border-t-2 border-t-[#8055E8]/60">
                    <div className="flex items-center justify-between font-mono-code text-[11px] mb-2">
                      <span className="text-[#54D9E8]">{ev.year}</span>
                      <span className="text-[#F5F5FA]/40">{ev.type}</span>
                    </div>
                    <h4 className="text-base font-semibold text-[#F5F5FA]">{ev.title}</h4>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#F5F5FA]/60 leading-relaxed">
                      {ev.venue}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Academic Journey & Sleek Resume Studio Card (No Jarring White PDF Box!) */}
        <div id="education" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-[#54D9E8]" />
              <h3 className="font-display text-2xl font-semibold text-[#F5F5FA]">
                Academic Foundation
              </h3>
            </div>

            <SpotlightCard className="rounded-3xl p-6 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-xs text-[#54D9E8]">{PROFILE.duration}</span>
                <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-[#54D9E8]/12 border border-[#54D9E8]/35 text-[#54D9E8]">
                  CGPA {PROFILE.cgpa} / {PROFILE.cgpaScale}
                </span>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-[#F5F5FA]">{PROFILE.degree}</h4>
                <p className="text-sm sm:text-base text-[#F5F5FA]/80 mt-1">{PROFILE.college}</p>
                <p className="text-xs text-[#F5F5FA]/50 mt-0.5">
                  Chennai, Tamil Nadu · {PROFILE.yearLabel}
                </p>
              </div>
            </SpotlightCard>

            <SpotlightCard className="rounded-3xl p-6 sm:p-7 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code text-xs text-[#8055E8]">Graduated May 2024</span>
                <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-[#8055E8]/15 border border-[#8055E8]/35 text-[#F5F5FA]">
                  80.3%
                </span>
              </div>
              <h4 className="text-lg font-semibold text-[#F5F5FA]">Class XII – CBSE (PCMB)</h4>
              <p className="text-sm text-[#F5F5FA]/65">
                Jayapriya Vidyalaya Senior Secondary School (CBSE) · Virudhachalam, Tamil Nadu
              </p>
            </SpotlightCard>
          </div>

          <div id="resume" className="lg:col-span-5 flex flex-col justify-between">
            <div className="flex items-center gap-2.5 mb-5">
              <FileText className="w-5 h-5 text-[#8055E8]" />
              <h3 className="font-display text-2xl font-semibold text-[#F5F5FA]">
                Curriculum Vitae
              </h3>
            </div>

            <SpotlightCard className="flex-1 rounded-3xl p-7 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-block font-mono-code text-xs text-[#54D9E8]">
                  PDF · 2 PAGES
                </span>
                <h4 className="text-xl font-semibold text-[#F5F5FA]">
                  Reshma T — Complete Resume
                </h4>
                <p className="text-sm text-[#F5F5FA]/65 leading-relaxed">
                  Includes SRET academic transcripts, AI &amp; Frontend internship details, projects,
                  certifications, and technical achievements.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-[#F5F5FA] bg-gradient-to-r from-[#8055E8] to-[#4A8DFF] cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>Preview Resume</span>
                </button>
                <a
                  href={PROFILE.resumePath}
                  download
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-[#F5F5FA] bg-[#080810]/80 border border-[#F5F5FA]/14 hover:border-[#54D9E8] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>

      {/* Certificate Enlargement Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[95] grid place-items-center bg-[#080810]/88 backdrop-blur-xl p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.3, ease: LUX_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-[#101226] border border-[#F5F5FA]/15 p-6 sm:p-10 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                className="absolute top-5 right-5 grid place-items-center w-9 h-9 rounded-full bg-[#080810] border border-[#F5F5FA]/14 text-[#F5F5FA]/80 hover:text-[#54D9E8] cursor-pointer"
                aria-label="Close certificate preview"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="rounded-2xl p-6 sm:p-8 bg-[#080810] border border-[#F5F5FA]/12 space-y-6">
                <div className="flex items-center justify-between">
                  <span
                    style={{ borderColor: `${activeCert.accent}55`, color: activeCert.accent }}
                    className="font-mono-code text-xs font-semibold px-3 py-1 rounded-full border bg-[#101226]"
                  >
                    {activeCert.issuer}
                  </span>
                  <Award className="w-6 h-6 text-[#54D9E8]" />
                </div>

                <div>
                  <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#F5F5FA]/45">
                    Verified Credential Summary
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#F5F5FA] mt-2">
                    {activeCert.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#F5F5FA]/70 leading-relaxed">
                    {activeCert.credentialSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeCert.focusAreas.map((f) => (
                    <span
                      key={f}
                      className="font-mono-code text-xs px-3 py-1 rounded-lg bg-[#101226] border border-[#F5F5FA]/10 text-[#54D9E8]"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#F5F5FA]/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code text-[#F5F5FA]/55">
                  <span>
                    Recipient: {PROFILE.name} ({PROFILE.shortCollege})
                  </span>
                  <span className="text-[#54D9E8]">Issued: {activeCert.year}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* On-Demand Resume PDF Modal */}
      <AnimatePresence>
        {resumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setResumeOpen(false)}
            className="fixed inset-0 z-[95] grid place-items-center bg-[#080810]/90 backdrop-blur-xl p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Resume PDF Preview"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.28, ease: LUX_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-3xl bg-[#101226] border border-[#F5F5FA]/15 p-4 sm:p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-display font-semibold text-[#F5F5FA]">
                  Reshma T — Resume
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={PROFILE.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#080810] border border-[#F5F5FA]/15 text-[#F5F5FA] hover:border-[#54D9E8]"
                  >
                    <span>New Tab</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(false)}
                    className="grid place-items-center w-8 h-8 rounded-full bg-[#080810] border border-[#F5F5FA]/15 text-[#F5F5FA] cursor-pointer"
                    aria-label="Close resume preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <iframe
                src={`${PROFILE.resumePath}#view=FitH`}
                title="Reshma T Resume PDF"
                className="w-full h-[76vh] rounded-2xl bg-white border-0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
