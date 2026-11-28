import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { ProjectCategory, ProjectItem, PROJECTS } from '../data/portfolio';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { LUX_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';
import { ProjectArtwork } from './ProjectArtwork';

const CATEGORIES: ProjectCategory[] = [
  'Artificial Intelligence & Machine Learning',
  'Data Analytics',
  'Natural Language Processing',
  'C++ Development',
  'Advanced C++',
  'Web Development',
  'Computer Networks',
];

type SortMode = 'sequential' | 'recent' | 'impact';

const IMPACT_RANK: Record<number, number> = {
  2: 11, // EcoGuard AI (Research)
  1: 10, // Job Market Skill Analysis
  8: 9,  // Pest Infestation Prediction
  3: 8,  // AgriConnect (Hackathon)
  9: 7,  // Digital Burnout Analyzer
  4: 6,  // NetScope
  11: 5, // Duplicate File Finder
  10: 4, // Smart Home Lifecycle
  5: 3,  // Trust360 AI
  6: 2,  // CivicSense AI
  7: 1,  // CascadeGuard AI
};

interface ProjectsSectionProps {
  activeProjectId: number | null;
  onOpenProject: (id: number) => void;
  onCloseProject: () => void;
}

const ArchitectureDiagram: React.FC<{ nodes: string[] }> = ({ nodes }) => {
  const count = nodes.length;
  const width = 680;
  const boxW = 132;
  const gap = (width - count * boxW) / (count + 1);
  return (
    <svg
      viewBox={`0 0 ${width} 100`}
      className="w-full h-auto"
      role="img"
      aria-label={`Architecture flow: ${nodes.join(' to ')}`}
    >
      <defs>
        <linearGradient id="archStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8055E8" />
          <stop offset="100%" stopColor="#54D9E8" />
        </linearGradient>
      </defs>
      {nodes.map((label, idx) => {
        const x = gap + idx * (boxW + gap);
        const y = 22;
        const nextX = gap + (idx + 1) * (boxW + gap);
        return (
          <g key={label}>
            {idx < count - 1 && (
              <>
                <line
                  x1={x + boxW}
                  y1={50}
                  x2={nextX}
                  y2={50}
                  stroke="url(#archStroke)"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <polygon points={`${nextX - 6},45 ${nextX},50 ${nextX - 6},55`} fill="#54D9E8" />
              </>
            )}
            <rect
              x={x}
              y={y}
              width={boxW}
              height={56}
              rx={12}
              fill="#080810"
              stroke={idx === count - 1 ? '#54D9E8' : '#8055E8'}
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <text
              x={x + boxW / 2}
              y={50}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-[#F5F5FA] text-[10.5px] font-medium"
            >
              {label.length > 20 ? `${label.slice(0, 18)}…` : label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  activeProjectId,
  onOpenProject,
  onCloseProject,
}) => {
  // Multi-select categories (empty array = All)
  const [selectedCats, setSelectedCats] = useState<ProjectCategory[]>([]);
  const [sortBy, setSortBy] = useState<SortMode>('sequential');
  const [query, setQuery] = useState('');

  const toggleCat = (cat: ProjectCategory) => {
    setSelectedCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const orderedProjects = useMemo(() => {
    const q = query.toLowerCase().trim();
    const list = PROJECTS.filter((p) => {
      const matchesCat =
        selectedCats.length === 0 || selectedCats.some((c) => p.categories.includes(c));
      const matchesQuery =
        !q ||
        `${p.title} ${p.subtitle} ${p.academicArea ?? ''} ${p.intro} ${p.tech.join(' ')} ${p.categories.join(' ')}`
          .toLowerCase()
          .includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'recent') {
      return [...list].sort((a, b) => b.id - a.id);
    }
    if (sortBy === 'impact') {
      return [...list].sort((a, b) => (IMPACT_RANK[b.id] ?? 0) - (IMPACT_RANK[a.id] ?? 0));
    }
    return [...list].sort((a, b) => a.id - b.id);
  }, [selectedCats, sortBy, query]);

  const activeProject: ProjectItem | null = useMemo(
    () => PROJECTS.find((p) => p.id === activeProjectId) ?? null,
    [activeProjectId]
  );

  useEffect(() => {
    if (!activeProject) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseProject();
      if (e.key === 'ArrowRight') {
        const sorted = [...PROJECTS].sort((a, b) => a.id - b.id);
        const idx = sorted.findIndex((p) => p.id === activeProject.id);
        onOpenProject(sorted[(idx + 1) % sorted.length].id);
      }
      if (e.key === 'ArrowLeft') {
        const sorted = [...PROJECTS].sort((a, b) => a.id - b.id);
        const idx = sorted.findIndex((p) => p.id === activeProject.id);
        onOpenProject(sorted[(idx - 1 + sorted.length) % sorted.length].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeProject, onCloseProject, onOpenProject]);

  const jumpSibling = (dir: -1 | 1) => {
    if (!activeProject) return;
    const sorted = [...PROJECTS].sort((a, b) => a.id - b.id);
    const idx = sorted.findIndex((p) => p.id === activeProject.id);
    const next = sorted[(idx + dir + sorted.length) % sorted.length];
    onOpenProject(next.id);
  };

  const hasValidLink = (url?: string) => Boolean(url && !url.includes('{{'));

  return (
    <section id="projects" className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-10">
        <SectionHeading
          index="04"
          kicker="Project Laboratory"
          title="All 11"
          highlight="Projects"
          subtitle="Numbered 01 through 11 with domain-distinct visuals, multi-select tag filters, and sort controls."
        />

        {/* Multi-Select Filter, Sort & Search Toolbar */}
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by multi-select tags">
              <button
                type="button"
                onClick={() => setSelectedCats([])}
                aria-pressed={selectedCats.length === 0}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  selectedCats.length === 0
                    ? 'bg-gradient-to-r from-[#8055E8] to-[#4A8DFF] text-[#F5F5FA]'
                    : 'bg-[#101226]/65 border border-[#F5F5FA]/12 text-[#F5F5FA]/75 hover:text-[#F5F5FA]'
                }`}
              >
                All ({PROJECTS.length})
              </button>
              {CATEGORIES.map((cat) => {
                const count = PROJECTS.filter((p) => p.categories.includes(cat)).length;
                const active = selectedCats.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleCat(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#54D9E8]/20 border border-[#54D9E8] text-[#54D9E8]'
                        : 'bg-[#101226]/55 border border-[#F5F5FA]/10 text-[#F5F5FA]/70 hover:text-[#F5F5FA]'
                    }`}
                  >
                    {cat} <span className="opacity-70 font-mono-code text-[11px]">({count})</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {/* Sort Toggle */}
              <div className="inline-flex rounded-full p-1 bg-[#101226]/80 border border-[#F5F5FA]/12">
                {(
                  [
                    ['sequential', '01–11'],
                    ['recent', 'Most Recent'],
                    ['impact', 'Highest Impact'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSortBy(key)}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                      sortBy === key
                        ? 'bg-[#8055E8]/45 text-[#F5F5FA]'
                        : 'text-[#F5F5FA]/65 hover:text-[#F5F5FA]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-52">
                <Search className="w-3.5 h-3.5 text-[#F5F5FA]/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 01–11…"
                  aria-label="Search projects"
                  className="w-full pl-9 pr-3 py-2 rounded-full bg-[#101226]/80 border border-[#F5F5FA]/12 text-xs text-[#F5F5FA] placeholder:text-[#F5F5FA]/45 focus:outline-none focus:border-[#54D9E8]/60"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Animated Multi-Filter Project Grid */}
        {orderedProjects.length === 0 ? (
          <div className="lux-card rounded-3xl p-12 text-center text-[#F5F5FA]/70">
            No projects match your selected tags. Click &ldquo;All&rdquo; to reset.
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {orderedProjects.map((project) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: LUX_EASE }}
                >
                  <SpotlightCard
                    tilt
                    data-cursor="case-study"
                    onClick={() => onOpenProject(project.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onOpenProject(project.id);
                      }
                    }}
                    className="group h-full rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer hover:border-[#8055E8]/60"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden border-b border-[#F5F5FA]/[0.08] bg-[#080810]">
                      <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.05]">
                        <ProjectArtwork theme={project.visualTheme} />
                      </div>
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#080810] via-transparent to-transparent opacity-75"
                      />

                      <div className="absolute top-3 inset-x-3.5 flex items-center justify-between gap-2">
                        <span className="font-mono-code text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#080810]/90 border border-[#F5F5FA]/15 text-[#F5F5FA]">
                          PROJECT {String(project.id).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-mono-code text-[10.5px] px-2.5 py-1 rounded-full border bg-[#080810]/90 ${
                            project.isConcept
                              ? 'border-[#8055E8]/50 text-[#F5F5FA]/80'
                              : 'border-[#54D9E8]/40 text-[#54D9E8]'
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className="font-mono-code text-[10.5px] uppercase tracking-wider text-[#54D9E8] mb-1">
                          {project.categories[0]}
                        </p>
                        <h3 className="text-lg font-semibold text-[#F5F5FA] group-hover:text-[#54D9E8] transition-colors leading-snug">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-[#F5F5FA]/70 leading-relaxed line-clamp-2">
                          {project.intro}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#F5F5FA]/[0.08]">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="font-mono-code text-[10.5px] px-2 py-0.5 rounded bg-[#080810]/85 border border-[#F5F5FA]/10 text-[#F5F5FA]/75"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#54D9E8] shrink-0">
                          Explore <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Before & After Comparison Slider */}
        <BeforeAfterSlider />
      </div>

      {/* Case Study Presentation Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[95] bg-[#080810]/94 backdrop-blur-2xl overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.32, ease: LUX_EASE }}
              className="mx-auto max-w-4xl px-4 sm:px-8 py-8 sm:py-12 space-y-6"
            >
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F5F5FA]/12">
                <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-[#101226] border border-[#54D9E8]/40 text-[#54D9E8]">
                  PROJECT {String(activeProject.id).padStart(2, '0')} · {activeProject.status}
                </span>
                <button
                  type="button"
                  onClick={onCloseProject}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#101226] border border-[#F5F5FA]/16 text-xs font-medium text-[#F5F5FA] hover:border-[#54D9E8] transition-colors cursor-pointer"
                  aria-label="Close case study modal"
                >
                  <span>Esc · Close</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <p className="font-mono-code text-xs uppercase tracking-wider text-[#8055E8] mb-2">
                  {activeProject.academicArea ?? activeProject.subtitle}
                </p>
                <h2
                  id="project-modal-title"
                  className="text-2xl sm:text-4xl font-semibold text-[#F5F5FA]"
                >
                  {activeProject.title}
                </h2>
                <p className="mt-3 text-base text-[#F5F5FA]/75 leading-relaxed">
                  {activeProject.intro}
                </p>
              </div>

              {activeProject.disclaimer && (
                <div className="rounded-2xl bg-[#101226]/90 border border-[#54D9E8]/30 px-5 py-3 flex items-center gap-3 text-xs sm:text-sm text-[#54D9E8]">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{activeProject.disclaimer}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="lux-card rounded-2xl p-6">
                  <h3 className="font-mono-code text-xs uppercase tracking-wider text-[#8055E8] mb-2">
                    1. Problem
                  </h3>
                  <p className="text-sm text-[#F5F5FA]/80 leading-relaxed">{activeProject.problem}</p>
                </div>
                <div className="lux-card rounded-2xl p-6">
                  <h3 className="font-mono-code text-xs uppercase tracking-wider text-[#54D9E8] mb-2">
                    2. My Role
                  </h3>
                  <p className="text-sm text-[#F5F5FA]/80 leading-relaxed">{activeProject.myRole}</p>
                </div>
              </div>

              <div className="lux-card rounded-2xl p-6 space-y-3">
                <h3 className="font-mono-code text-xs uppercase tracking-wider text-[#4A8DFF]">
                  3. Approach
                </h3>
                <p className="text-sm text-[#F5F5FA]/80">{activeProject.solution}</p>
                <ul className="space-y-1.5">
                  {activeProject.approach.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-[#F5F5FA]/75">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#4A8DFF] shrink-0" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lux-card rounded-2xl p-6 space-y-4">
                <h3 className="font-mono-code text-xs uppercase tracking-wider text-[#54D9E8]">
                  4. Architecture
                </h3>
                <div className="rounded-xl bg-[#080810]/85 border border-[#F5F5FA]/10 p-3 overflow-x-auto">
                  <ArchitectureDiagram nodes={activeProject.architectureNodes} />
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono-code text-xs px-3 py-1 rounded-lg bg-[#080810] border border-[#F5F5FA]/12 text-[#F5F5FA]/85"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="lux-card rounded-2xl p-6 space-y-3">
                  <h3 className="font-mono-code text-xs uppercase tracking-wider text-[#54D9E8]">
                    5. Results
                  </h3>
                  <p className="text-sm text-[#F5F5FA]/80">{activeProject.result}</p>
                  {activeProject.resultMetrics.some((m) => !m.includes('{{')) && (
                    <div className="space-y-1 pt-2 border-t border-[#F5F5FA]/10">
                      {activeProject.resultMetrics
                        .filter((m) => !m.includes('{{'))
                        .map((m) => (
                          <div key={m} className="font-mono-code text-xs text-[#54D9E8]">
                            {m}
                          </div>
                        ))}
                    </div>
                  )}
                </div>

                <div className="lux-card rounded-2xl p-6 space-y-3">
                  <h3 className="font-mono-code text-xs uppercase tracking-wider text-[#8055E8]">
                    6. What I&apos;d Improve Next
                  </h3>
                  <ul className="space-y-2">
                    {activeProject.improveNext.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#F5F5FA]/75">
                        <Sparkles className="w-3.5 h-3.5 text-[#8055E8] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {(hasValidLink(activeProject.github) || hasValidLink(activeProject.demo)) && (
                <div className="lux-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono-code text-xs uppercase tracking-wider text-[#F5F5FA]/65">
                    7. Repository &amp; Live Demo
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {hasValidLink(activeProject.github) && (
                      <a
                        href={activeProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#101226] border border-[#F5F5FA]/18 text-xs font-medium text-[#F5F5FA] hover:border-[#54D9E8]"
                      >
                        GitHub <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {hasValidLink(activeProject.demo) && (
                      <a
                        href={activeProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#8055E8] to-[#4A8DFF] text-xs font-semibold text-[#F5F5FA]"
                      >
                        Live Demo <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => jumpSibling(-1)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#101226] border border-[#F5F5FA]/14 text-xs sm:text-sm text-[#F5F5FA]/85 hover:border-[#8055E8] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => jumpSibling(1)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#101226] border border-[#F5F5FA]/14 text-xs sm:text-sm text-[#F5F5FA]/85 hover:border-[#54D9E8] cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
