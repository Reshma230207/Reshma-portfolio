import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, ChevronDown, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import { LUX_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';

export const ExperienceSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(EXPERIENCE[0]?.id ?? null);

  return (
    <section id="experience" className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="06"
          kicker="Industry Milestones"
          title="Professional"
          highlight="Experience"
          subtitle="Hands-on engineering internships building agentic AI analytics platforms and full-stack web applications."
        />

        <div className="relative pl-7 sm:pl-10">
          {/* Glowing Vertical Timeline Path */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#54D9E8] via-[#8055E8]/70 to-transparent"
          />

          <div className="space-y-6">
            {EXPERIENCE.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: LUX_EASE }}
                  className="relative"
                >
                  {/* Milestone Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-7 sm:-left-10 top-7 w-6 h-6 sm:w-8 sm:h-8 rounded-full grid place-items-center transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#080810] border-2 border-[#54D9E8] shadow-[0_0_20px_rgba(84,217,232,0.55)]'
                        : 'bg-[#101226] border border-[#8055E8]/60'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isOpen ? 'bg-[#54D9E8]' : 'bg-[#8055E8]'
                      }`}
                    />
                  </span>

                  <SpotlightCard
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setOpenId(isOpen ? null : item.id);
                      }
                    }}
                    className={`rounded-3xl p-6 sm:p-8 cursor-pointer transition-all duration-300 ${
                      isOpen ? 'border-[#8055E8]/55' : 'hover:border-[#F5F5FA]/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-3 text-xs font-mono-code">
                          <span className="text-[#54D9E8]">{item.period}</span>
                          <span className="inline-flex items-center gap-1 text-[#F5F5FA]/55">
                            <MapPin className="w-3 h-3" />
                            {item.location}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F5FA]">
                          {item.role}{' '}
                          <span className="text-[#F5F5FA]/55 font-normal">— {item.company}</span>
                        </h3>
                        <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#8055E8] font-medium pt-0.5">
                          <Briefcase className="w-3.5 h-3.5 shrink-0" />
                          <span>{item.projectTitle}</span>
                        </p>
                      </div>

                      <span
                        className={`grid place-items-center w-9 h-9 rounded-xl border border-[#F5F5FA]/12 bg-[#080810]/70 text-[#F5F5FA]/70 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 border-[#54D9E8]/50 text-[#54D9E8]' : ''
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: LUX_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pt-5 mt-5 border-t border-[#F5F5FA]/10 space-y-5">
                            <ul className="space-y-2.5">
                              {item.highlights.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-3 text-sm sm:text-[15px] text-[#F5F5FA]/75 leading-relaxed"
                                >
                                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#54D9E8] shrink-0" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="flex flex-wrap gap-2">
                              {item.tech.map((t) => (
                                <span
                                  key={t}
                                  className="font-mono-code text-[11px] px-2.5 py-1 rounded-lg bg-[#080810]/85 border border-[#F5F5FA]/10 text-[#F5F5FA]/80"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

