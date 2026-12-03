import { Layers, Mail, Trophy } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MagneticElement } from '../ui/MagneticElement';

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#05070D] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-[#0B0F19] border border-white/10 flex items-center justify-center font-mono text-xs font-bold text-[#10B981]">
            RT
          </span>
          <div>
            <div className="text-sm font-bold text-white tracking-tight">
              MY Profile · IDAI Universe
            </div>
            <p className="text-xs text-slate-400">
              &copy; 2026 {PROFILE.name}. All Rights Reserved.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <MagneticElement strength={0.3}>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Gmail"
              className="min-w-[44px] min-h-[44px] rounded-full bg-[#0B0F19] border border-white/10 text-slate-300 hover:text-[#38BDF8] hover:border-[#38BDF8]/50 hover:shadow-[0_0_20px_-4px_rgba(56,189,248,0.55)] flex items-center justify-center transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
          </MagneticElement>
          <MagneticElement strength={0.3}>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="min-w-[44px] min-h-[44px] rounded-full bg-[#0B0F19] border border-white/10 text-slate-300 hover:text-[#A855F7] hover:border-[#A855F7]/50 hover:shadow-[0_0_20px_-4px_rgba(168,85,247,0.55)] flex items-center justify-center transition-all"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current"
                aria-hidden="true"
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
            </a>
          </MagneticElement>
          <MagneticElement strength={0.3}>
            <a
              href={PROFILE.chessUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chess.com"
              title="Chess.com"
              className="min-w-[44px] min-h-[44px] rounded-full bg-[#0B0F19] border border-white/10 text-slate-300 hover:text-[#10B981] hover:border-[#10B981]/50 hover:shadow-[0_0_20px_-4px_rgba(16,185,129,0.55)] flex items-center justify-center transition-all"
            >
              <Trophy className="w-4 h-4" />
            </a>
          </MagneticElement>
          <MagneticElement strength={0.3}>
            <a
              href="https://rayaantasnim.github.io/Rayaan-Tasnim/Parts/Creations/index.html"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Creations Directory"
              title="Creations Directory"
              className="min-w-[44px] min-h-[44px] rounded-full bg-[#0B0F19] border border-white/10 text-slate-300 hover:text-amber-400 hover:border-amber-400/50 hover:shadow-[0_0_20px_-4px_rgba(251,191,36,0.55)] flex items-center justify-center transition-all"
            >
              <Layers className="w-4 h-4" />
            </a>
          </MagneticElement>
        </div>
      </div>
    </footer>
  );
}
