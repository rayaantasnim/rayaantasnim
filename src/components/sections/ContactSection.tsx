import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useSpotlightPointer } from '../../hooks/useSpotlightPointer';
import { MagneticElement } from '../ui/MagneticElement';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const { onMouseMove, spotlightStyle } = useSpotlightPointer('#38BDF8');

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    window.setTimeout(() => setSubmitted(false), 4000);
  };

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
              09. Transmission Channel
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
            onSubmit={handleSubmit}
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
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ada Lovelace"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0B0F19] border border-white/10 text-white text-sm focus:outline-none focus:border-[#38BDF8] transition-colors"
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
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ada@example.com"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0B0F19] border border-white/10 text-white text-sm focus:outline-none focus:border-[#38BDF8] transition-colors"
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
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Discuss project, competitive programming, or collaboration..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#0B0F19] border border-white/10 text-white text-sm focus:outline-none focus:border-[#38BDF8] transition-colors"
              />
            </div>

            <MagneticElement strength={0.14} className="w-full">
              <button
                type="submit"
                className="group w-full min-h-[46px] py-3 rounded-xl bg-gradient-to-r from-[#38BDF8] to-blue-500 text-[#05070D] font-bold text-sm hover:brightness-110 hover:shadow-[0_0_28px_-4px_rgba(56,189,248,0.65)] transition-all inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>Send Message</span>
              </button>
            </MagneticElement>

            {submitted && (
              <div
                role="status"
                className="text-xs font-mono text-[#10B981] text-center pt-1"
              >
                ✓ Transmission logged! Ready for follow-up via {PROFILE.email}.
              </div>
            )}
          </form>
        </div>
      </motion.div>
    </section>
  );
}
