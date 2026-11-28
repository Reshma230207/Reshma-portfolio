import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpenCheck, Building2, Calendar, CheckCircle2, FileText, X } from 'lucide-react';
import { RESEARCH_TOPICS, ResearchItem } from '../data/portfolio';
import { LUX_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';
import { ResearchArtwork } from './ProjectArtwork';

export const ResearchSection: React.FC = () => {
  const [activeResearch, setActiveResearch] = useState<ResearchItem | null>(null);

  useEffect(() => {
    if (!activeResearch) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveResearch(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeResearch]);

  return (
    <section id="research" className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          kicker="Academic Inquiry"
          title="Research &"
          highlight="Publications"
          subtitle="Exploring ideas, investigating challenges, and contributing to technology-driven research."
        />

        {/* Side-by-Side Editorial Research Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {RESEARCH_TOPICS.map((paper, idx) => (
            <motion.article
              key={paper.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: LUX_EASE }}
            >
              <SpotlightCard className="h-full rounded-3xl overflow-hidden flex flex-col justify-between border-[#F5F5FA]/10 hover:border-[#54D9E8]/45">
                <div className="relative aspect-[16/7.5] border-b border-[#F5F5FA]/[0.08] bg-[#080810] overflow-hidden">
                  <ResearchArtwork theme={paper.visualTheme} />
                  <div className="absolute top-3.5 inset-x-4 flex items-center justify-between gap-2">
                    <span className="font-mono-code text-[11px] font-semibold text-[#54D9E8] px-3 py-1 rounded-full bg-[#080810]/85 border border-[#54D9E8]/35">
                      {paper.code}
                    </span>
                    <span className="font-mono-code text-[11px] text-[#F5F5FA]/85 px-3 py-1 rounded-full bg-[#080810]/85 border border-[#8055E8]/45">
                      {paper.status}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <p className="font-mono-code text-[11px] text-[#54D9E8]">{paper.area}</p>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F5FA] leading-snug">
                      {paper.title}
                    </h3>

                    {(paper.institution || paper.year) && (
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#F5F5FA]/65">
                        {paper.institution && (
                          <span className="inline-flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-[#8055E8]" />
                            {paper.institution}
                          </span>
                        )}
                        {paper.year && (
                          <span className="inline-flex items-center gap-1 font-mono-code text-[#54D9E8]">
                            <Calendar className="w-3.5 h-3.5" />
                            {paper.year}
                          </span>
                        )}
                      </div>
                    )}

                    <p className="text-sm text-[#F5F5FA]/70 leading-relaxed">{paper.abstract}</p>
                  </div>

                  <div className="pt-4 border-t border-[#F5F5FA]/[0.08] flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#F5F5FA]/55">
                      <BookOpenCheck className="w-4 h-4 text-[#54D9E8]" />
                      <span>{paper.objectives.length} Objectives</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveResearch(paper)}
                      className="group inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-[#F5F5FA] bg-[#101226] border border-[#54D9E8]/35 hover:border-[#54D9E8] hover:bg-[#54D9E8]/15 transition-all cursor-pointer"
                    >
                      <span>View Research</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#54D9E8]" />
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Research Brief Presentation Modal */}
      <AnimatePresence>
        {activeResearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveResearch(null)}
            className="fixed inset-0 z-[95] bg-[#080810]/92 backdrop-blur-2xl overflow-y-auto p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="research-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.32, ease: LUX_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto max-w-4xl rounded-3xl bg-[#101226] border border-[#F5F5FA]/14 p-6 sm:p-10 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F5F5FA]/10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-[#080810] border border-[#54D9E8]/35 text-[#54D9E8]">
                    {activeResearch.code}
                  </span>
                  <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-[#8055E8]/20 border border-[#8055E8]/40 text-[#F5F5FA]">
                    {activeResearch.status}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveResearch(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#080810] border border-[#F5F5FA]/14 text-xs text-[#F5F5FA] hover:border-[#54D9E8] cursor-pointer"
                  aria-label="Close research presentation"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <p className="font-mono-code text-xs uppercase tracking-wider text-[#54D9E8]">
                  {activeResearch.area}
                </p>
                <h2
                  id="research-modal-title"
                  className="text-2xl sm:text-4xl font-semibold text-[#F5F5FA] leading-tight"
                >
                  {activeResearch.title}
                </h2>
                {(activeResearch.institution || activeResearch.year) && (
                  <p className="text-sm text-[#F5F5FA]/65">
                    {[activeResearch.institution, activeResearch.year].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#F5F5FA]/10 aspect-[16/6.5] bg-[#080810]">
                <ResearchArtwork theme={activeResearch.visualTheme} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#080810]/80 border border-[#F5F5FA]/10 p-5 space-y-2">
                  <h3 className="font-mono-code text-xs uppercase tracking-wider text-[#8055E8]">
                    Research Overview
                  </h3>
                  <p className="text-sm text-[#F5F5FA]/75 leading-relaxed">
                    {activeResearch.abstract}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#080810]/80 border border-[#F5F5FA]/10 p-5 space-y-2">
                  <h3 className="font-mono-code text-xs uppercase tracking-wider text-[#54D9E8]">
                    Problem Statement
                  </h3>
                  <p className="text-sm text-[#F5F5FA]/75 leading-relaxed">
                    {activeResearch.problemStatement}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#080810]/80 border border-[#F5F5FA]/10 p-5 space-y-3">
                  <h3 className="font-mono-code text-xs uppercase tracking-wider text-[#4A8DFF]">
                    Research Objectives
                  </h3>
                  <ul className="space-y-2">
                    {activeResearch.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2.5 text-sm text-[#F5F5FA]/75">
                        <CheckCircle2 className="w-4 h-4 text-[#54D9E8] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#080810]/80 border border-[#F5F5FA]/10 p-5 space-y-3">
                  <h3 className="font-mono-code text-xs uppercase tracking-wider text-[#54D9E8]">
                    Methodology Scope
                  </h3>
                  <ul className="space-y-2">
                    {activeResearch.methodology.map((m) => (
                      <li key={m} className="flex items-start gap-2.5 text-sm text-[#F5F5FA]/75">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8055E8] shrink-0" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl bg-[#080810]/90 border border-[#F5F5FA]/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#54D9E8]">
                    Findings &amp; Status
                  </span>
                  <p className="text-sm text-[#F5F5FA]/70">{activeResearch.findingsNote}</p>
                </div>
                {activeResearch.documentNote && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono-code text-[#F5F5FA]/50 shrink-0">
                    <FileText className="w-3.5 h-3.5" />
                    {activeResearch.documentNote}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

