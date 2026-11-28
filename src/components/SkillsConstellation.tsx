import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, SKILL_NODES, SKILL_RADAR, SkillCategory } from '../data/portfolio';
import { LUX_EASE, SectionHeading, SpotlightCard } from './MotionPrimitives';

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'AI & ML',
  'Languages',
  'Web & Backend',
  'Databases',
  'Tools',
  'Core Concepts',
];

interface SkillsConstellationProps {
  onSelectProject: (projectId: number) => void;
}

export const SkillsConstellation: React.FC<SkillsConstellationProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');
  const [selectedId, setSelectedId] = useState<string>('python');
  const [hoveredAxis, setHoveredAxis] = useState<string | null>(null);

  const visibleNodes = useMemo(
    () =>
      activeCategory === 'All'
        ? SKILL_NODES
        : SKILL_NODES.filter((n) => n.category === activeCategory),
    [activeCategory]
  );

  const selectedSkill = useMemo(
    () => SKILL_NODES.find((n) => n.id === selectedId) ?? SKILL_NODES[0],
    [selectedId]
  );

  const relatedProjects = useMemo(
    () => PROJECTS.filter((p) => selectedSkill.relatedProjectIds.includes(p.id)),
    [selectedSkill]
  );

  const radar = useMemo(() => {
    const cx = 140;
    const cy = 135;
    const maxR = 86;
    const total = SKILL_RADAR.length;
    const points = SKILL_RADAR.map((item, i) => {
      const angle = (Math.PI * 2 * i) / total - Math.PI / 2;
      const ratio = item.value / 100;
      return {
        ...item,
        x: cx + Math.cos(angle) * maxR * ratio,
        y: cy + Math.sin(angle) * maxR * ratio,
        lx: cx + Math.cos(angle) * (maxR + 24),
        ly: cy + Math.sin(angle) * (maxR + 19),
        ax: cx + Math.cos(angle) * maxR,
        ay: cy + Math.sin(angle) * maxR,
      };
    });
    const polygon = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const rings = [0.33, 0.66, 1].map((scale) =>
      SKILL_RADAR.map((_, i) => {
        const angle = (Math.PI * 2 * i) / total - Math.PI / 2;
        return `${(cx + Math.cos(angle) * maxR * scale).toFixed(1)},${(
          cy +
          Math.sin(angle) * maxR * scale
        ).toFixed(1)}`;
      }).join(' ')
    );
    return { cx, cy, points, polygon, rings };
  }, []);

  const activeAxisInfo = useMemo(
    () => SKILL_RADAR.find((r) => r.axis === hoveredAxis) ?? SKILL_RADAR[0],
    [hoveredAxis]
  );

  return (
    <section id="skills" className="relative py-24 md:py-32 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          kicker="Capabilities"
          title="Interactive"
          highlight="Tech Stack"
          subtitle="Filter by domain or click any technology to inspect how it powers my projects and internships."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Domain Filter + Clean Skill Grid + Brief */}
          <SpotlightCard className="lg:col-span-7 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* Clean Category Tabs */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveCategory(cat);
                        if (cat !== 'All') {
                          const first = SKILL_NODES.find((n) => n.category === cat);
                          if (first) setSelectedId(first.id);
                        }
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#8055E8]/30 border border-[#8055E8] text-[#F5F5FA]'
                          : 'bg-[#080810]/65 border border-[#F5F5FA]/10 text-[#F5F5FA]/70 hover:text-[#F5F5FA]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Skill Chips */}
              <div className="flex flex-wrap gap-2.5">
                {visibleNodes.map((node) => {
                  const isSelected = node.id === selectedSkill.id;
                  const isConnected = selectedSkill.relatedSkills.includes(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#8055E8] to-[#4A8DFF] text-[#F5F5FA] border border-[#54D9E8]/70 shadow-[0_8px_20px_rgba(128,85,232,0.35)]'
                          : isConnected
                          ? 'bg-[#54D9E8]/12 text-[#54D9E8] border border-[#54D9E8]/45'
                          : 'bg-[#080810]/75 text-[#F5F5FA]/80 border border-[#F5F5FA]/10 hover:border-[#8055E8]/50'
                      }`}
                    >
                      {node.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Selected Skill Summary */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSkill.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: LUX_EASE }}
                className="pt-6 border-t border-[#F5F5FA]/10 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] text-[#54D9E8]">
                      <Layers className="w-3.5 h-3.5" />
                      {selectedSkill.category}
                    </span>
                    <h3 className="text-xl font-semibold text-[#F5F5FA] mt-0.5">
                      {selectedSkill.name}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-[#F5F5FA]/70 leading-relaxed">{selectedSkill.summary}</p>

                {relatedProjects.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {relatedProjects.slice(0, 4).map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onSelectProject(proj.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#080810] border border-[#F5F5FA]/12 text-[#F5F5FA]/85 hover:border-[#54D9E8] hover:text-[#54D9E8] transition-colors cursor-pointer"
                      >
                        <span>{proj.shortTitle}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>

          {/* Right: Clean 5-Axis SVG Skill Radar */}
          <SpotlightCard className="lg:col-span-5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs uppercase tracking-wider text-[#54D9E8]">
                Domain Radar
              </span>
              <span className="font-mono-code text-xs text-[#F5F5FA]/70">
                {activeAxisInfo.axis} · {activeAxisInfo.value}%
              </span>
            </div>

            <svg
              viewBox="0 0 280 265"
              className="w-full max-w-[290px] mx-auto overflow-visible"
              role="img"
              aria-label="5-axis technical skill radar across AI/ML, Data Analytics, Full-Stack, Languages, and Tools"
            >
              <defs>
                <linearGradient id="radarFill" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8055E8" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#54D9E8" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              {radar.rings.map((ring, idx) => (
                <polygon
                  key={idx}
                  points={ring}
                  fill="none"
                  stroke="rgba(245,245,250,0.12)"
                  strokeWidth="1"
                />
              ))}
              {radar.points.map((p) => (
                <line
                  key={p.axis}
                  x1={radar.cx}
                  y1={radar.cy}
                  x2={p.ax}
                  y2={p.ay}
                  stroke="rgba(245,245,250,0.12)"
                  strokeWidth="1"
                />
              ))}
              <motion.polygon
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: LUX_EASE }}
                style={{ transformOrigin: `${radar.cx}px ${radar.cy}px` }}
                points={radar.polygon}
                fill="url(#radarFill)"
                stroke="#54D9E8"
                strokeWidth="2"
              />
              {radar.points.map((p) => (
                <g
                  key={p.axis}
                  onMouseEnter={() => setHoveredAxis(p.axis)}
                  onFocus={() => setHoveredAxis(p.axis)}
                  tabIndex={0}
                  className="cursor-pointer outline-none"
                >
                  <circle cx={p.x} cy={p.y} r="4.5" fill="#54D9E8" stroke="#080810" strokeWidth="1.5" />
                  <text
                    x={p.lx}
                    y={p.ly}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-[#F5F5FA]/85 text-[10px] font-medium"
                  >
                    {p.axis}
                  </text>
                </g>
              ))}
            </svg>

            <div className="pt-4 border-t border-[#F5F5FA]/10 text-center">
              <p className="text-xs sm:text-sm text-[#F5F5FA]/70">{activeAxisInfo.summary}</p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
