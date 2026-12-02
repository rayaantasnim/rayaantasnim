import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { HeroParticleWave } from '../canvas/HeroParticleWave';
import { MagneticElement } from '../ui/MagneticElement';
import { TiltBentoCard } from '../ui/TiltBentoCard';

const METRIC_ACCENTS = ['#38BDF8', '#A855F7', '#10B981', '#FBBF24'];

export function HeroSection() {
  return (
    <section
      id="identity"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-16 overflow-hidden"
    >
      {/* Interactive 3D Three.js Particle Wave Background */}
      <HeroParticleWave />

      {/* Subtle radial depth vignette for effortless text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,7,13,0.15)_0%,rgba(5,7,13,0.85)_80%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full text-center space-y-8">
        {/* Top Status Indicator Pill */}
        <div className="hero-reveal flex justify-center">
          <div className="shimmer-badge inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-[#0B0F19]/90 border border-white/12 text-xs font-mono text-slate-200 shadow-lg">
            <span className="text-[#38BDF8] font-semibold">
              Founder @ IDAI Universe
            </span>
            <span className="text-slate-500" aria-hidden="true">
              ·
            </span>
            <span className="text-[#A855F7] font-semibold">
              Codeforces 1655 Expert
            </span>
            <span className="text-slate-500 hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="text-[#10B981] font-semibold hidden sm:inline">
              Olympiad Edge
            </span>
          </div>
        </div>

        {/* Monumental Kinetic Headline */}
        <div className="space-y-4">
          <h1 className="hero-reveal text-4xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight text-white leading-[1.05]">
            <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <p className="hero-reveal font-serif italic text-xl sm:text-3xl lg:text-4xl text-[#38BDF8] tracking-tight">
            {PROFILE.quote}
          </p>

          <p className="hero-reveal text-sm sm:text-lg font-mono text-slate-300 max-w-3xl mx-auto">
            {PROFILE.role}
          </p>

          <p className="hero-reveal text-xs sm:text-sm text-slate-400 flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
            <span>{PROFILE.location}</span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[#38BDF8]/90">
              {PROFILE.subQuote}
            </span>
          </p>
        </div>

        {/* Dual High-Contrast Magnetic Pill CTAs */}
        <div className="hero-reveal flex flex-wrap items-center justify-center gap-4 pt-2">
          <MagneticElement strength={0.28}>
            <a
              href="#ecosystems"
              className="group min-h-[44px] inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-[#38BDF8] via-blue-500 to-[#A855F7] text-[#05070D] font-bold text-sm hover:brightness-110 transition-all shadow-[0_0_30px_-6px_rgba(56,189,248,0.55)] hover:shadow-[0_0_42px_-2px_rgba(56,189,248,0.8)]"
            >
              <span>Explore Ecosystems</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </MagneticElement>

          <MagneticElement strength={0.28}>
            <a
              href="#contact"
              className="group min-h-[44px] inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#0B0F19]/90 border border-white/15 text-white font-semibold text-sm hover:border-[#38BDF8]/60 hover:text-[#38BDF8] hover:shadow-[0_0_28px_-6px_rgba(56,189,248,0.45)] transition-all"
            >
              <Mail
                className="w-4 h-4 text-[#38BDF8] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>Get In Touch</span>
            </a>
          </MagneticElement>
        </div>

        {/* Integrated 4-Column Spotlight Telemetry Bar */}
        <div className="hero-reveal grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-6 max-w-4xl mx-auto">
          {PROFILE.metrics.map((metric, idx) => (
            <TiltBentoCard
              key={metric.label}
              accentHex={METRIC_ACCENTS[idx % METRIC_ACCENTS.length]}
              innerClassName="p-4 sm:p-5 text-center"
            >
              <div
                className={`text-2xl sm:text-3xl font-extrabold font-mono tabular-nums ${metric.accentClass}`}
              >
                {metric.value}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 mt-1 font-mono tracking-wide">
                {metric.label}
              </div>
            </TiltBentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
