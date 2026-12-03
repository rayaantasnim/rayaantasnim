import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Check,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  Layers,
  Quote,
  Search,
  Sparkles,
  Terminal,
  Trophy,
  X,
} from 'lucide-react';
import { ECOSYSTEMS, type EcosystemItem } from '../../data/ecosystems';
import { PROFILE } from '../../data/profile';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectEcosystem: (ecosystem: EcosystemItem) => void;
}

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Ecosystems' | 'Quick Actions';
  title: string;
  subtitle: string;
  keywords: string;
  icon: ReactNode;
  shortcut?: string;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectEcosystem,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const jumpToSection = (id: string) => {
    onClose();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const input = document.createElement('textarea');
        input.value = PROFILE.email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const allCommands = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = [
      {
        id: 'nav-identity',
        group: 'Navigation',
        title: 'Identity & 3D Particle Hero',
        subtitle: 'Jump to top hero section and key metrics',
        keywords: 'home hero identity 3d particle metrics',
        icon: <Sparkles className="w-4 h-4 text-[#38BDF8]" />,
        action: () => jumpToSection('identity'),
      },
      {
        id: 'nav-overview',
        group: 'Navigation',
        title: '01 · Overview & Live Kernel Console',
        subtitle: 'Executive summary, mission, and math kernel',
        keywords: 'overview mission kernel console miller rabin',
        icon: <Terminal className="w-4 h-4 text-[#38BDF8]" />,
        action: () => jumpToSection('overview'),
      },
      {
        id: 'nav-ratings',
        group: 'Navigation',
        title: '02 · Competitive Programming Ratings',
        subtitle: 'Codeforces Expert (1655) & AtCoder (rayaan1)',
        keywords: 'ratings codeforces atcoder rayaan1 1655 200 expert',
        icon: <Trophy className="w-4 h-4 text-[#38BDF8]" />,
        action: () => jumpToSection('ratings'),
      },
      {
        id: 'nav-about',
        group: 'Navigation',
        title: '03 · About Me & Aspirations',
        subtitle: 'MIT, NASA JPL, NHSPC/IOI, Cadet Merit & Karate',
        keywords: 'about bio aspirations mit nasa karate merit',
        icon: <Compass className="w-4 h-4 text-[#10B981]" />,
        action: () => jumpToSection('about'),
      },
      {
        id: 'nav-achievements',
        group: 'Navigation',
        title: '04 · Achievements & Honors',
        subtitle: 'NHSPC, BdMO, Cadet Merit 57th, ICT Olympiad & Scholarships',
        keywords: 'achievements honors awards nhspc bdmo gonitbid scholarship',
        icon: <Award className="w-4 h-4 text-amber-400" />,
        action: () => jumpToSection('achievements'),
      },
      {
        id: 'nav-ecosystems',
        group: 'Navigation',
        title: '05 · Platforms & Flagship Ecosystems',
        subtitle: 'Explore 6 flagship projects & 3D quantum core',
        keywords: 'ecosystems projects idai olympiad arithmo plantipedia',
        icon: <Layers className="w-4 h-4 text-[#A855F7]" />,
        action: () => jumpToSection('ecosystems'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        title: '06–08 · Skills & Tech Stack Directory',
        subtitle: '11 engineering disciplines & 52-tool interactive directory',
        keywords: 'skills tech stack c++ python typescript react threejs mongodb django',
        icon: <Code2 className="w-4 h-4 text-[#38BDF8]" />,
        action: () => jumpToSection('skills'),
      },
      {
        id: 'nav-stats',
        group: 'Navigation',
        title: '09 · GitHub Telemetry & Activity',
        subtitle: 'Live commit streaks and top languages',
        keywords: 'telemetry github stats activity streaks',
        icon: <Trophy className="w-4 h-4 text-[#10B981]" />,
        action: () => jumpToSection('stats'),
      },
      {
        id: 'nav-philosophy',
        group: 'Navigation',
        title: '10 · Philosophy & Ideology',
        subtitle: 'The Unyielding Law & Temporal Horizon quotes',
        keywords: 'philosophy ideology quotes manifesto discipline',
        icon: <Quote className="w-4 h-4 text-[#A855F7]" />,
        action: () => jumpToSection('philosophy'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        title: '11 · Transmission Channel (Contact)',
        subtitle: 'Send direct message via FormBold or copy email',
        keywords: 'contact email message collaborate formbold',
        icon: <ArrowRight className="w-4 h-4 text-[#38BDF8]" />,
        action: () => jumpToSection('contact'),
      },
    ];

    const ecoCommands: CommandItem[] = ECOSYSTEMS.map((eco) => ({
      id: `eco-${eco.id}`,
      group: 'Ecosystems',
      title: `Open ${eco.title}`,
      subtitle: `${eco.subtitle} · ${eco.badge}`,
      keywords: `${eco.title} ${eco.subtitle} ${eco.badge} ${eco.summary}`,
      icon: (
        <span
          className="w-2.5 h-2.5 rounded-full block"
          style={{ backgroundColor: eco.accentHex }}
        />
      ),
      shortcut: 'Modal',
      action: () => {
        onClose();
        onSelectEcosystem(eco);
      },
    }));

    const quickCommands: CommandItem[] = [
      {
        id: 'action-copy-email',
        group: 'Quick Actions',
        title: copiedEmail ? 'Copied Email Address!' : `Copy ${PROFILE.email}`,
        subtitle: 'Copy direct contact email to clipboard',
        keywords: 'copy email gmail rayaantasnim',
        icon: copiedEmail ? (
          <Check className="w-4 h-4 text-[#10B981]" />
        ) : (
          <Copy className="w-4 h-4 text-[#38BDF8]" />
        ),
        shortcut: 'Copy',
        action: () => {
          void handleCopyEmail();
        },
      },
      {
        id: 'action-github',
        group: 'Quick Actions',
        title: 'Launch GitHub Profile',
        subtitle: 'github.com/rayaantasnim (150+ repositories)',
        keywords: 'github repositories profile open source',
        icon: <ExternalLink className="w-4 h-4 text-[#A855F7]" />,
        shortcut: 'External',
        action: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'action-codeforces',
        group: 'Quick Actions',
        title: 'Launch Codeforces (rayaan1)',
        subtitle: 'Competitive Programming · Expert (1655 Rating)',
        keywords: 'codeforces cp rating expert 1655 rayaan1',
        icon: <ExternalLink className="w-4 h-4 text-[#38BDF8]" />,
        shortcut: 'External',
        action: () => {
          window.open(
            'https://codeforces.com/profile/rayaan1',
            '_blank',
            'noopener,noreferrer',
          );
          onClose();
        },
      },
      {
        id: 'action-atcoder',
        group: 'Quick Actions',
        title: 'Launch AtCoder (rayaan1)',
        subtitle: 'Competitive Programming · Rating 200',
        keywords: 'atcoder cp rating 200 rayaan1',
        icon: <ExternalLink className="w-4 h-4 text-[#10B981]" />,
        shortcut: 'External',
        action: () => {
          window.open(
            'https://atcoder.jp/users/rayaan1',
            '_blank',
            'noopener,noreferrer',
          );
          onClose();
        },
      },
      {
        id: 'action-chess',
        group: 'Quick Actions',
        title: 'Launch Chess.com Profile',
        subtitle: 'chess.com/member/rayaantasnim',
        keywords: 'chess profile games',
        icon: <ExternalLink className="w-4 h-4 text-[#10B981]" />,
        shortcut: 'External',
        action: () => {
          window.open(PROFILE.chessUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...ecoCommands, ...quickCommands, ...navCommands];
  }, [copiedEmail, onClose, onSelectEcosystem]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allCommands;
    return allCommands.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [allCommands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0,
        );
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0,
        );
        return;
      }
      if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  const grouped = useMemo(() => {
    const order: CommandItem['group'][] = [
      'Ecosystems',
      'Quick Actions',
      'Navigation',
    ];
    return order
      .map((group) => ({
        group,
        items: filtered.filter((item) => item.group === group),
      }))
      .filter((section) => section.items.length > 0);
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="command-palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-16 sm:pt-24 bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[#0B0F19]/95 border border-white/15 shadow-[0_32px_90px_-12px_rgba(0,0,0,0.95)] overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 sm:px-5 h-14 border-b border-white/10">
              <Search className="w-4 h-4 text-[#38BDF8] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ecosystems, jump to sections, or run actions..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none font-sans"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Command Palette"
                className="min-w-[36px] min-h-[36px] rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results Body */}
            <div className="max-h-[60vh] overflow-y-auto p-2.5 sm:p-3 space-y-4">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-slate-500">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                grouped.map((section) => (
                  <div key={section.group} className="space-y-1">
                    <div className="px-3 py-1 text-[11px] font-mono text-slate-500">
                      {section.group}
                    </div>
                    {section.items.map((item) => {
                      const flatIndex = filtered.findIndex(
                        (candidate) => candidate.id === item.id,
                      );
                      const isActive = flatIndex === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={item.action}
                          className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                            isActive
                              ? 'bg-[#38BDF8]/12 border border-[#38BDF8]/35 text-white'
                              : 'border border-transparent text-slate-300 hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-[#05070D] border border-white/10 flex items-center justify-center shrink-0">
                              {item.icon}
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold truncate">
                                {item.title}
                              </div>
                              <div className="text-xs text-slate-400 truncate">
                                {item.subtitle}
                              </div>
                            </div>
                          </div>
                          {item.shortcut && (
                            <span className="text-[11px] font-mono text-slate-400 shrink-0 px-2 py-0.5 rounded bg-[#05070D] border border-white/10">
                              {item.shortcut}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Keyboard Footer Hints */}
            <div className="px-4 py-2.5 border-t border-white/10 bg-[#05070D]/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Execute</span>
                <span>Esc Close</span>
              </div>
              <span>Rayaan Tasnim · Command Kernel</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
