import { useState } from 'react';
import { Activity, Code2, Flame } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function TelemetrySection() {
  const [failedWidgets, setFailedWidgets] = useState<Record<string, boolean>>(
    {},
  );

  return (
    <section
      id="stats"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-mono tracking-widest text-[#10B981]">
            08. Live Telemetry
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            GitHub Statistics &amp; Activity
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Real-time commit telemetry and community engagement stats.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROFILE.telemetryWidgets.map((widget, idx) => (
            <div
              key={widget.title}
              className={`obsidian-glass rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4 ${
                idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <h3
                className={`text-sm font-mono flex items-center gap-2 ${widget.accentClass}`}
              >
                {idx === 0 && <Activity className="w-4 h-4" />}
                {idx === 1 && <Flame className="w-4 h-4" />}
                {idx === 2 && <Code2 className="w-4 h-4" />}
                <span>{widget.title}</span>
              </h3>

              {failedWidgets[widget.title] ? (
                <div className="w-full min-h-[160px] rounded-xl bg-[#05070D] border border-white/10 flex flex-col items-center justify-center p-4 space-y-2">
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
                  className="w-full rounded-xl"
                />
              )}
            </div>
          ))}
        </div>

        <div className="obsidian-glass rounded-2xl p-6 flex flex-wrap items-center justify-around gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-white font-mono tabular-nums">
              150+
            </div>
            <div className="text-xs text-slate-400 font-mono mt-1">
              Repositories
            </div>
          </div>
          <div className="w-px h-8 bg-white/10 hidden sm:block" />
          <div>
            <div className="text-2xl font-bold text-[#38BDF8] font-mono tabular-nums">
              1655
            </div>
            <div className="text-xs text-slate-400 font-mono mt-1">
              Codeforces Rating (Expert)
            </div>
          </div>
          <div className="w-px h-8 bg-white/10 hidden sm:block" />
          <div>
            <div className="text-2xl font-bold text-[#A855F7] font-mono">
              Active
            </div>
            <div className="text-xs text-slate-400 font-mono mt-1">
              Open Source Contributor
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
