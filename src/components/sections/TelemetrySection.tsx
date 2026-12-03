import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Code2, Flame } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { TiltBentoCard } from '../ui/TiltBentoCard';

const WIDGET_ACCENTS = ['#38BDF8', '#A855F7', '#10B981'];

const telemetryGridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const telemetryItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function TelemetrySection() {
  const [failedWidgets, setFailedWidgets] = useState<Record<string, boolean>>(
    {},
  );

  return (
    <section
      id="stats"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="space-y-12 sm:space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono tracking-widest text-[#10B981]">
            09. Live Telemetry
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            GitHub Statistics &amp; Activity
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Real-time commit telemetry and community engagement stats.
          </p>
        </div>

        <motion.div
          variants={telemetryGridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          {PROFILE.telemetryWidgets.map((widget, idx) => (
            <motion.div
              key={widget.title}
              variants={telemetryItemVariants}
              className="h-full"
            >
              <TiltBentoCard
                accentHex={WIDGET_ACCENTS[idx % WIDGET_ACCENTS.length]}
                enableTilt={false}
                innerClassName="p-6 flex flex-col justify-between gap-4 text-center"
              >
                <h3
                  className={`text-sm font-mono flex items-center justify-center gap-2 shrink-0 ${widget.accentClass}`}
                >
                  {idx === 0 && <Activity className="w-4 h-4 shrink-0" />}
                  {idx === 1 && <Flame className="w-4 h-4 shrink-0" />}
                  {idx === 2 && <Code2 className="w-4 h-4 shrink-0" />}
                  <span>{widget.title}</span>
                </h3>

                <div className="w-full h-44 md:h-40 lg:h-48 rounded-xl bg-[#05070D]/80 border border-white/8 p-3 flex items-center justify-center overflow-hidden">
                  {failedWidgets[widget.title] ? (
                    <div className="flex flex-col items-center justify-center space-y-2 px-2">
                      <span
                        className={`font-mono text-sm font-bold ${widget.accentClass}`}
                      >
                        {widget.fallbackTitle}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        github.com/rayaantasnim
                      </span>
                    </div>
                  ) : (
                    <img
                      src={widget.src}
                      alt={widget.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedWidgets((prev) => ({
                          ...prev,
                          [widget.title]: true,
                        }))
                      }
                      className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg"
                    />
                  )}
                </div>
              </TiltBentoCard>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <TiltBentoCard
            accentHex="#38BDF8"
            enableTilt={false}
            innerClassName="p-6 flex flex-col items-center justify-center text-center gap-1.5"
          >
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums">
              150+
            </div>
            <div className="text-xs text-slate-400 font-mono">
              Repositories
            </div>
          </TiltBentoCard>

          <TiltBentoCard
            accentHex="#A855F7"
            enableTilt={false}
            innerClassName="p-6 flex flex-col items-center justify-center text-center gap-1.5"
          >
            <div className="text-2xl sm:text-3xl font-bold text-[#38BDF8] font-mono tabular-nums">
              1655
            </div>
            <div className="text-xs text-slate-400 font-mono">
              Codeforces Rating (Expert)
            </div>
          </TiltBentoCard>

          <TiltBentoCard
            accentHex="#10B981"
            enableTilt={false}
            innerClassName="p-6 flex flex-col items-center justify-center text-center gap-1.5"
          >
            <div className="text-2xl sm:text-3xl font-bold text-[#A855F7] font-mono">
              Active
            </div>
            <div className="text-xs text-slate-400 font-mono">
              Open Source Contributor
            </div>
          </TiltBentoCard>
        </div>
      </div>
    </section>
  );
}
