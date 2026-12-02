import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Binary,
  Bot,
  BookOpen,
  CloudUpload,
  Code2,
  Cpu,
  Gamepad2,
  Keyboard,
  Layers,
} from 'lucide-react';
import {
  ADVANCED_CONCEPTS,
  SKILL_DISCIPLINES,
  TECH_FILTER_TABS,
  TECH_STACK_ITEMS,
  type AdvancedConcept,
  type TechCategory,
} from '../../data/skills';

function ConceptIcon({ name }: { name: AdvancedConcept['iconName'] }) {
  switch (name) {
    case 'layers':
      return <Layers className="w-5 h-5" />;
    case 'gamepad-2':
      return <Gamepad2 className="w-5 h-5" />;
    case 'cpu':
      return <Cpu className="w-5 h-5" />;
    case 'bot':
      return <Bot className="w-5 h-5" />;
    case 'cloud-upload':
      return <CloudUpload className="w-5 h-5" />;
    case 'book-open':
      return <BookOpen className="w-5 h-5" />;
    case 'binary':
      return <Binary className="w-5 h-5" />;
    case 'keyboard':
      return <Keyboard className="w-5 h-5" />;
  }
}

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<TechCategory>('all');

  const filteredTools =
    activeFilter === 'all'
      ? TECH_STACK_ITEMS
      : TECH_STACK_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div className="space-y-24">
      {/* 05. 11 TECHNICAL ENGINEERING DISCIPLINES */}
      <section
        id="skills"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-mono tracking-widest text-[#38BDF8]">
              05. Core Competencies
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Skills Breakdown
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Comprehensive breakdown across 11 technical engineering
              disciplines.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_DISCIPLINES.map((discipline) => (
              <article
                key={discipline.number}
                className={`obsidian-glass rounded-2xl p-6 flex flex-col justify-between space-y-4 ${
                  discipline.wide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="space-y-2.5">
                  <span className="text-xs font-mono text-[#38BDF8]">
                    {discipline.number}. {discipline.category}
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    {discipline.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {discipline.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className={`px-2.5 py-0.5 rounded-md text-xs font-mono border ${tag.toneClass}`}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>
                <blockquote className="text-xs text-slate-400 italic leading-relaxed pt-2 border-t border-white/6">
                  {discipline.quote}
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06. ADVANCED CONCEPTS */}
      <section
        id="advanced"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-mono tracking-widest text-[#A855F7]">
              06. Specialized Methodologies
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Advanced Concepts
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Sophisticated architectural methodologies and discrete
              mathematical patterns.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ADVANCED_CONCEPTS.map((concept) => (
              <article
                key={concept.title}
                className="obsidian-glass rounded-2xl p-6 space-y-3 hover:border-white/20 transition-colors"
              >
                <div className={`p-3 rounded-xl w-fit ${concept.accentClass}`}>
                  <ConceptIcon name={concept.iconName} />
                </div>
                <h3 className="text-base font-bold text-white">
                  {concept.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {concept.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 07. INTERACTIVE TECH STACK DIRECTORY (FRAMER MOTION LAYOUTID) */}
      <section
        id="techstack"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-mono tracking-widest text-[#38BDF8]">
              07. Interactive Directory
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Tech Stack Showcase
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Filter through tools, frameworks, and operational platforms.
            </p>
          </div>

          {/* Shared-layout Pill Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter tech stack by category"
            className="flex flex-wrap justify-center gap-2"
          >
            {TECH_FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative min-h-[40px] px-4 py-2 rounded-full text-xs font-mono transition-colors ${
                    isSelected
                      ? 'text-[#05070D] font-bold'
                      : 'bg-[#0B0F19] border border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="tech-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#38BDF8]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredTools.map((tool) => (
                <motion.div
                  layout
                  key={tool.name}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="obsidian-glass rounded-xl p-4 text-center space-y-2 hover:border-[#38BDF8]/40 transition-colors"
                >
                  <div className={`w-8 h-8 mx-auto flex items-center justify-center ${tool.colorClass}`}>
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div className="text-sm font-bold text-white">{tool.name}</div>
                  <div className="text-[11px] font-mono text-slate-400">
                    {tool.role}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
