import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  CloudLightning,
  Cpu,
  Leaf,
  Swords,
} from 'lucide-react';
import { ECOSYSTEMS, type EcosystemItem } from '../../data/ecosystems';
import { useSpotlightPointer } from '../../hooks/useSpotlightPointer';
import { EcosystemNodeVisualizer } from '../canvas/EcosystemNodeVisualizer';
import { MagneticElement } from '../ui/MagneticElement';
import { TiltBentoCard } from '../ui/TiltBentoCard';

interface EcosystemsSectionProps {
  onSelectEcosystem: (ecosystem: EcosystemItem) => void;
}

function EcosystemIcon({
  name,
  hex,
}: {
  name: EcosystemItem['iconName'];
  hex: string;
}) {
  const style = { color: hex };
  switch (name) {
    case 'cloud-lightning':
      return <CloudLightning className="w-6 h-6" style={style} />;
    case 'cpu':
      return <Cpu className="w-6 h-6" style={style} />;
    case 'swords':
      return <Swords className="w-6 h-6" style={style} />;
    case 'calculator':
      return <Calculator className="w-6 h-6" style={style} />;
    case 'leaf':
      return <Leaf className="w-6 h-6" style={style} />;
    case 'book-open':
      return <BookOpen className="w-6 h-6" style={style} />;
  }
}

export function EcosystemsSection({
  onSelectEcosystem,
}: EcosystemsSectionProps) {
  const [focusedEcosystem, setFocusedEcosystem] = useState<EcosystemItem>(
    ECOSYSTEMS[0],
  );
  const { onMouseMove, spotlightStyle } = useSpotlightPointer(
    focusedEcosystem.accentHex,
  );

  return (
    <section
      id="ecosystems"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-mono tracking-widest text-[#38BDF8]">
            03. Digital Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Platforms &amp; Ecosystems
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Sovereign architectures built for high-velocity orchestration and
            mathematical speed.
          </p>
        </div>

        {/* Interactive 3D Wireframe / Icosahedron Node Visualizer Spotlight */}
        <div
          onMouseMove={onMouseMove}
          style={spotlightStyle}
          className="spotlight-card obsidian-glass rounded-3xl p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center overflow-hidden"
        >
          <div className="relative z-10 lg:col-span-5 h-72 sm:h-80 lg:h-[340px] w-full rounded-2xl bg-[#05070D]/90 border border-white/8 overflow-hidden">
            <EcosystemNodeVisualizer
              activeId={focusedEcosystem.id}
              accentHex={focusedEcosystem.accentHex}
            />
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-slate-400 px-3 py-1.5 rounded-lg bg-[#05070D]/80 border border-white/8">
              <span>Quantum Geodesic Core</span>
              <span style={{ color: focusedEcosystem.accentHex }}>
                Drag to inspect
              </span>
            </div>
          </div>

          <div className="relative z-10 lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="font-mono text-xs font-semibold"
                style={{ color: focusedEcosystem.accentHex }}
              >
                {focusedEcosystem.subtitle}
              </span>
              <span className="font-mono text-xs text-slate-400">
                {focusedEcosystem.badge} · {focusedEcosystem.footerMeta}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              {focusedEcosystem.title}
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {focusedEcosystem.summary}
            </p>

            {/* Quick Node Selector Tabs */}
            <div className="flex flex-wrap gap-2 pt-1">
              {ECOSYSTEMS.map((eco) => {
                const active = eco.id === focusedEcosystem.id;
                return (
                  <button
                    key={eco.id}
                    type="button"
                    onClick={() => setFocusedEcosystem(eco)}
                    className={`shimmer-badge min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                      active
                        ? 'bg-white text-[#05070D] border-white font-bold shadow-[0_0_20px_-4px_rgba(255,255,255,0.45)]'
                        : 'bg-[#05070D] text-slate-300 border-white/10 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {eco.title}
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <MagneticElement strength={0.25}>
                <button
                  type="button"
                  onClick={() => onSelectEcosystem(focusedEcosystem)}
                  className="group min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-[#05070D] transition-all hover:brightness-110 active:scale-95"
                  style={{
                    backgroundColor: focusedEcosystem.accentHex,
                    boxShadow: `0 0 26px -6px ${focusedEcosystem.accentHex}99`,
                  }}
                >
                  <span>{focusedEcosystem.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </MagneticElement>
            </div>
          </div>
        </div>

        {/* Asymmetrical 6-Ecosystem Bento Grid */}
        <div className="bento-grid grid grid-cols-1 lg:grid-cols-12 gap-6">
          {ECOSYSTEMS.map((eco) => (
            <TiltBentoCard
              key={eco.id}
              accentHex={eco.accentHex}
              className={`bento-card ${eco.bentoSpan}`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="p-3 rounded-xl border border-white/10 shrink-0"
                      style={{ backgroundColor: `${eco.accentHex}16` }}
                    >
                      <EcosystemIcon name={eco.iconName} hex={eco.accentHex} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        {eco.title}
                      </h3>
                      <p
                        className="text-xs font-mono"
                        style={{ color: eco.accentHex }}
                      >
                        {eco.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 whitespace-nowrap shrink-0">
                    {eco.badge}
                  </span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {eco.summary}
                </p>

                <ul className="space-y-2 text-xs font-mono text-slate-400">
                  {eco.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-3.5 h-3.5 shrink-0 mt-0.5"
                        style={{ color: eco.accentHex }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setFocusedEcosystem(eco);
                    onSelectEcosystem(eco);
                  }}
                  className="group min-h-[40px] inline-flex items-center gap-1.5 text-xs font-mono font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded"
                  style={{ color: eco.accentHex }}
                >
                  <span>{eco.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <span className="text-[11px] font-mono text-slate-500">
                  {eco.footerMeta}
                </span>
              </div>
            </TiltBentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
