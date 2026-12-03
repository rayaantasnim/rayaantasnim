import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Binary,
  BookOpen,
  Bot,
  Box,
  Brain,
  Cloud,
  CloudUpload,
  Code2,
  Cpu,
  Database,
  Eye,
  Gamepad2,
  GitBranch,
  Globe,
  Keyboard,
  Layers,
  Layout,
  Palette,
  PenTool,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react';
import {
  ADVANCED_CONCEPTS,
  SKILL_DISCIPLINES,
  TECH_FILTER_TABS,
  TECH_STACK_ITEMS,
  type AdvancedConcept,
  type TechCategory,
} from '../../data/skills';
import { useSpotlightPointer } from '../../hooks/useSpotlightPointer';
import { TiltBentoCard } from '../ui/TiltBentoCard';

const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const gridItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function getTechAccentHex(colorClass: string): string {
  if (colorClass.includes('cyan')) return '#22D3EE';
  if (colorClass.includes('sky')) return '#38BDF8';
  if (colorClass.includes('purple')) return '#A855F7';
  if (colorClass.includes('emerald') || colorClass.includes('green'))
    return '#10B981';
  if (colorClass.includes('orange')) return '#F97316';
  if (colorClass.includes('yellow')) return '#FACC15';
  if (colorClass.includes('red') || colorClass.includes('rose'))
    return '#F43F5E';
  if (colorClass.includes('pink')) return '#EC4899';
  if (colorClass.includes('lime')) return '#84CC16';
  if (colorClass.includes('teal')) return '#14B8A6';
  if (colorClass.includes('blue')) return '#60A5FA';
  return '#E2E8F0';
}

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

function TechToolIcon({
  tool,
}: {
  tool: (typeof TECH_STACK_ITEMS)[number];
}) {
  const n = tool.name.toLowerCase();
  if (n.includes('figma') || n.includes('illustrator'))
    return <PenTool className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('photoshop') || n.includes('canva'))
    return <Palette className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('three') || n.includes('webgl'))
    return <Box className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('gsap') || n.includes('p5'))
    return <Sparkles className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('html') || n.includes('css') || n.includes('tailwind') || n.includes('bootstrap'))
    return <Layout className="w-6 h-6" aria-hidden="true" />;
  if (
    n.includes('postgres') ||
    n.includes('mysql') ||
    n.includes('mongo') ||
    n.includes('redis') ||
    n.includes('sqlite')
  )
    return <Database className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('supabase') || n.includes('firebase') || n.includes('vercel'))
    return <Cloud className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('fastapi') || n.includes('django') || n.includes('express') || n.includes('uvicorn') || n.includes('node'))
    return <Server className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('vision') || n.includes('cocossd'))
    return <Eye className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('matplotlib') || n.includes('pandas') || n.includes('numpy'))
    return <BarChart3 className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('tensorflow') || n.includes('ml5') || n.includes('gemini') || n.includes('nlp') || n.includes('teachable'))
    return <Brain className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('requests') || n.includes('beautifulsoup'))
    return <Globe className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('github actions'))
    return <Workflow className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('git'))
    return <GitBranch className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('prettier') || n.includes('selenium'))
    return <Wrench className="w-6 h-6" aria-hidden="true" />;
  if (n.includes('vs code'))
    return <Terminal className="w-6 h-6" aria-hidden="true" />;
  return <Code2 className="w-6 h-6" aria-hidden="true" />;
}

function TechDirectoryCard({
  tool,
}: {
  tool: (typeof TECH_STACK_ITEMS)[number];
}) {
  const accentHex = getTechAccentHex(tool.colorClass);
  const { onMouseMove, spotlightStyle } = useSpotlightPointer(accentHex);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.05, y: -3 }}
      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
      onMouseMove={onMouseMove}
      style={spotlightStyle}
      className="spotlight-card shimmer-badge obsidian-glass rounded-xl p-4 text-center space-y-2 border border-white/10 hover:border-white/25 transition-colors cursor-default"
    >
      <div
        className={`relative z-10 w-8 h-8 mx-auto flex items-center justify-center ${tool.colorClass}`}
      >
        <TechToolIcon tool={tool} />
      </div>
      <div className="relative z-10 text-sm font-bold text-white">
        {tool.name}
      </div>
      <div className="relative z-10 text-[11px] font-mono text-slate-400">
        {tool.role}
      </div>
    </motion.div>
  );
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
              06. Core Competencies
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Skills Breakdown
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Comprehensive breakdown across 11 technical engineering
              disciplines.
            </p>
          </div>

          <motion.div
            variants={gridContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {SKILL_DISCIPLINES.map((discipline) => {
              const cardAccent = getTechAccentHex(
                discipline.tags[0]?.toneClass ?? '',
              );
              return (
                <motion.div
                  key={discipline.number}
                  variants={gridItemVariants}
                  className={`h-full ${
                    discipline.wide ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <TiltBentoCard
                    accentHex={cardAccent}
                    enableTilt={false}
                    innerClassName="p-6 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <span className="text-xs font-mono text-[#38BDF8]">
                        {discipline.number}. {discipline.category}
                      </span>
                      <h3 className="text-lg font-bold text-white">
                        {discipline.title}
                      </h3>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {discipline.tags.map((tag) => {
                          const hue = getTechAccentHex(tag.toneClass);
                          return (
                            <motion.span
                              key={tag.label}
                              whileHover={{ scale: 1.05 }}
                              transition={{
                                type: 'spring',
                                stiffness: 420,
                                damping: 20,
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = hue;
                                e.currentTarget.style.boxShadow = `0 0 14px -4px ${hue}88`;
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = '';
                                e.currentTarget.style.boxShadow = '';
                              }}
                              className={`shimmer-badge px-2.5 py-0.5 rounded-md text-xs font-mono border transition-colors cursor-default ${tag.toneClass}`}
                            >
                              {tag.label}
                            </motion.span>
                          );
                        })}
                      </div>
                    </div>
                    <blockquote className="text-xs text-slate-400 italic leading-relaxed pt-2 border-t border-white/6">
                      {discipline.quote}
                    </blockquote>
                  </TiltBentoCard>
                </motion.div>
              );
            })}
          </motion.div>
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
              07. Specialized Methodologies
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Advanced Concepts
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Sophisticated architectural methodologies and discrete
              mathematical patterns.
            </p>
          </div>

          <motion.div
            variants={gridContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
          >
            {ADVANCED_CONCEPTS.map((concept) => {
              const accent = getTechAccentHex(concept.accentClass);
              return (
                <motion.div
                  key={concept.title}
                  variants={gridItemVariants}
                  className="h-full"
                >
                  <TiltBentoCard
                    accentHex={accent}
                    enableTilt={false}
                    innerClassName="p-6 sm:p-7 flex flex-col justify-start gap-3.5"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`p-3 rounded-xl w-fit shrink-0 ${concept.accentClass}`}>
                        <ConceptIcon name={concept.iconName} />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {concept.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {concept.description}
                    </p>
                  </TiltBentoCard>
                </motion.div>
              );
            })}
          </motion.div>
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
              08. Interactive Directory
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
                      : 'bg-[#0B0F19] border border-white/10 text-slate-300 hover:text-white hover:border-white/25'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="tech-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#38BDF8] shadow-[0_0_24px_-4px_rgba(56,189,248,0.65)]"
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
                <TechDirectoryCard key={tool.name} tool={tool} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
