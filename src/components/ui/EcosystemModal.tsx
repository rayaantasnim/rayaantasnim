import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Calculator,
  CloudLightning,
  Cpu,
  ExternalLink,
  Leaf,
  Swords,
  X,
} from 'lucide-react';
import type { EcosystemItem } from '../../data/ecosystems';

interface EcosystemModalProps {
  ecosystem: EcosystemItem | null;
  onClose: () => void;
}

function ModalIcon({
  name,
  color,
}: {
  name: EcosystemItem['iconName'];
  color: string;
}) {
  const style = { color };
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

export function EcosystemModal({ ecosystem, onClose }: EcosystemModalProps) {
  useEffect(() => {
    if (!ecosystem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [ecosystem, onClose]);

  return (
    <AnimatePresence>
      {ecosystem && (
        <motion.div
          key="ecosystem-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ecosystem-modal-title"
        >
          <motion.div
            key={ecosystem.id}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#0B0F19] border border-white/15 p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9)]"
            style={{ borderColor: `${ecosystem.accentHex}55` }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3.5">
                <div
                  className="p-2.5 rounded-xl border border-white/10"
                  style={{ backgroundColor: `${ecosystem.accentHex}18` }}
                >
                  <ModalIcon
                    name={ecosystem.iconName}
                    color={ecosystem.accentHex}
                  />
                </div>
                <div>
                  <h3
                    id="ecosystem-modal-title"
                    className="text-xl font-bold text-white"
                  >
                    {ecosystem.modalTitle}
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">
                    {ecosystem.subtitle} · {ecosystem.footerMeta}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {ecosystem.modalDescription}
            </p>

            <div className="space-y-3 bg-[#05070D] p-4 sm:p-5 rounded-2xl border border-white/10 font-mono text-xs">
              {ecosystem.modalSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2"
                >
                  <strong className={`${spec.accentClass} shrink-0`}>
                    {spec.label}:
                  </strong>
                  <span className="text-slate-300">{spec.detail}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={ecosystem.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-slate-200 hover:text-white hover:border-white/25 transition-colors"
              >
                <span>Open Repository</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-[#05070D] font-bold text-xs transition-transform active:scale-95"
                style={{ backgroundColor: ecosystem.accentHex }}
              >
                {ecosystem.modalCloseLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
