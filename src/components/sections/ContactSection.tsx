import { type FormEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useSpotlightPointer } from '../../hooks/useSpotlightPointer';
import { MagneticElement } from '../ui/MagneticElement';

const FORMBOLD_ENDPOINT = 'https://formbold.com/s/oJb4B';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const resetTimerRef = useRef<number | null>(null);
  const { onMouseMove, spotlightStyle } = useSpotlightPointer('#38BDF8');

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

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
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(FORMBOLD_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        let serverError = `Transmission failed (HTTP ${response.status}).`;
        try {
          const data = (await response.json()) as { message?: string; error?: string };
          if (data.message || data.error) {
            serverError = data.message || data.error || serverError;
          }
        } catch {
          // Ignore non-JSON error body
        }
        throw new Error(serverError);
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
      resetTimerRef.current = window.setTimeout(() => {
        setStatus('idle');
      }, 6000);
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error && err.message
          ? err.message
          : `Unable to send transmission right now. Please email ${PROFILE.email} directly.`,
      );
    }
  };

  const isSubmitting = status === 'submitting';

  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 scroll-mt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        onMouseMove={onMouseMove}
        style={spotlightStyle}
        className="spotlight-card obsidian-glass rounded-3xl p-6 sm:p-12 border border-[#38BDF8]/25 overflow-hidden"
      >
        <div className="relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono tracking-widest text-[#38BDF8]">
              11. Transmission Channel
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Let&apos;s Architect the Future Together
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Interested in collaborating on open-source AI tools, mathematical
              algorithms, or WebGL web applications? Send a direct
              transmission.
            </p>

            <div className="p-4 rounded-2xl bg-[#05070D]/90 border border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-mono">
                    Direct Email
                  </span>
                  <p className="text-sm font-mono font-bold text-white break-all">
                    {PROFILE.email}
                  </p>
                </div>
              </div>

              <MagneticElement strength={0.25}>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shimmer-badge min-h-[40px] px-3.5 py-2 rounded-xl bg-white/8 hover:bg-white/15 border border-white/10 hover:border-[#38BDF8]/40 text-xs font-mono text-[#38BDF8] transition-all inline-flex items-center gap-1.5"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#10B981]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </MagneticElement>
            </div>
          </div>

          <form
            action={FORMBOLD_ENDPOINT}
            method="POST"
            onSubmit={handleSubmit}
            aria-busy={isSubmitting}
            className="space-y-4 bg-[#05070D]/80 p-6 rounded-2xl border border-white/10"
          >
            <h3 className="text-lg font-bold text-white">Send Message</h3>
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-mono text-slate-400 mb-1.5"
              >
                Your Name / Handle
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                disabled={isSubmitting}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (status === 'error' || status === 'success') setStatus('idle');
                }}
                placeholder="e.g. Ada Lovelace"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0B0F19] border border-white/10 text-white text-sm focus:outline-none focus:border-[#38BDF8] disabled:opacity-60 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-mono text-slate-400 mb-1.5"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                disabled={isSubmitting}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error' || status === 'success') setStatus('idle');
                }}
                placeholder="ada@example.com"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0B0F19] border border-white/10 text-white text-sm focus:outline-none focus:border-[#38BDF8] disabled:opacity-60 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono text-slate-400 mb-1.5"
              >
                Message Transmission
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                disabled={isSubmitting}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status === 'error' || status === 'success') setStatus('idle');
                }}
                placeholder="Discuss project, competitive programming, or collaboration..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#0B0F19] border border-white/10 text-white text-sm focus:outline-none focus:border-[#38BDF8] disabled:opacity-60 transition-colors"
              />
            </div>

            <MagneticElement strength={0.14} className="w-full">
              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full min-h-[46px] py-3 rounded-xl bg-gradient-to-r from-[#38BDF8] to-blue-500 text-[#05070D] font-bold text-sm hover:brightness-110 hover:shadow-[0_0_28px_-4px_rgba(56,189,248,0.65)] disabled:opacity-70 disabled:cursor-not-allowed transition-all inline-flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending Transmission...</span>
                  </>
                ) : (
                  <>
                    <Send
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </MagneticElement>

            {status === 'success' && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-2.5 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 px-4 py-3 text-xs font-mono text-[#10B981]"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Transmission Sent Successfully! Your message has been
                  dispatched to {PROFILE.email}.
                </span>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 text-xs font-mono text-rose-300"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}
          </form>
        </div>
      </motion.div>
    </section>
  );
}
