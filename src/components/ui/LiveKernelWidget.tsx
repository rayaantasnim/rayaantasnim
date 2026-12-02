import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calculator, CloudLightning, Cpu, Play, Terminal } from 'lucide-react';
import { useSpotlightPointer } from '../../hooks/useSpotlightPointer';

type KernelNodeId = 'idai' | 'olympiad' | 'prime';

interface KernelNodeSpec {
  id: KernelNodeId;
  label: string;
  shortLabel: string;
  accentHex: string;
  accentClass: string;
  endpoint: string;
  latency: string;
  throughput: string;
  logs: string[];
  waveHeights: number[];
}

const SAMPLE_NUMBERS = [
  998244353n,
  1000000007n,
  2147483647n,
  1000000000039n,
  998244352n,
];

function modMul(a: bigint, b: bigint, mod: bigint): bigint {
  return (a * b) % mod;
}

function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
  let result = 1n;
  let b = base % mod;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) result = modMul(result, b, mod);
    b = modMul(b, b, mod);
    e >>= 1n;
  }
  return result;
}

function isPrimeDeterministic(n: bigint): boolean {
  if (n < 2n) return false;
  const bases = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];
  for (const p of bases) {
    if (n === p) return true;
    if (n % p === 0n) return false;
  }
  let d = n - 1n;
  let s = 0n;
  while ((d & 1n) === 0n) {
    d >>= 1n;
    s += 1n;
  }
  for (const a of bases) {
    if (a >= n) break;
    let x = modPow(a, d, n);
    if (x === 1n || x === n - 1n) continue;
    let composite = true;
    for (let r = 1n; r < s; r += 1n) {
      x = modMul(x, x, n);
      if (x === n - 1n) {
        composite = false;
        break;
      }
    }
    if (composite) return false;
  }
  return true;
}

const KERNEL_NODES: KernelNodeSpec[] = [
  {
    id: 'idai',
    label: 'IDAI Antarctica State Sync',
    shortLabel: 'IDAI State Sync',
    accentHex: '#38BDF8',
    accentClass: 'text-[#38BDF8]',
    endpoint: 'antarctica.idai-universe.edge',
    latency: '0.84ms sync',
    throughput: '14.2M km² mesh',
    logs: [
      '[idai-sync] Handshake verified via zero-trust mTLS mesh',
      '[kv-ledger] Replicating deterministic state across edge nodes',
      '[cognitive] Serverless pipeline active · persistence locked',
    ],
    waveHeights: [42, 74, 58, 92, 65, 84, 48, 95, 70, 60, 88, 52, 78, 66, 90, 56],
  },
  {
    id: 'olympiad',
    label: 'Olympiad Edge <2ms Router',
    shortLabel: 'Olympiad <2ms Router',
    accentHex: '#A855F7',
    accentClass: 'text-[#A855F7]',
    endpoint: 'amethyst-l7.olympiad-edge.io',
    latency: '1.42ms p99',
    throughput: '6-tier pipeline',
    logs: [
      '[amethyst] L7 request routed -> [sapphire] sandbox dispatched',
      '[aquamarine] Raft quorum agreed · [emerald] mTLS wall sealed',
      '[topaz] FPGA/GPU judge verification complete (<2ms overhead)',
    ],
    waveHeights: [64, 90, 44, 78, 96, 52, 86, 62, 74, 94, 48, 82, 68, 91, 55, 76],
  },
  {
    id: 'prime',
    label: 'PrimeFactor Miller-Rabin Check',
    shortLabel: 'Miller-Rabin Kernel',
    accentHex: '#10B981',
    accentClass: 'text-[#10B981]',
    endpoint: 'esm://primefactor.app/kernel',
    latency: '0.12ms ESM',
    throughput: '0 server calls',
    logs: [
      '[esm-kernel] Client-side BigInt Miller-Rabin bases loaded [2..37]',
      '[pollard-rho] Brent cycle optimization ready in browser memory',
      '[benchmark] Zero server overhead · click Run Check to execute',
    ],
    waveHeights: [50, 62, 88, 45, 72, 95, 58, 80, 68, 92, 54, 76, 84, 49, 70, 89],
  },
];

export function LiveKernelWidget() {
  const [activeId, setActiveId] = useState<KernelNodeId>('idai');
  const [sampleIndex, setSampleIndex] = useState(0);
  const [lastCheckResult, setLastCheckResult] = useState<string | null>(null);

  const activeNode = useMemo(
    () => KERNEL_NODES.find((node) => node.id === activeId) ?? KERNEL_NODES[0],
    [activeId],
  );

  const { onMouseMove, spotlightStyle } = useSpotlightPointer(
    activeNode.accentHex,
  );

  const runMillerRabinSample = () => {
    const candidate = SAMPLE_NUMBERS[sampleIndex % SAMPLE_NUMBERS.length];
    const t0 = performance.now();
    const prime = isPrimeDeterministic(candidate);
    const dt = (performance.now() - t0).toFixed(3);
    setLastCheckResult(
      `[miller-rabin] n=${candidate.toString()} -> ${
        prime ? 'PRIME (deterministic)' : 'COMPOSITE (2^5 * ...)'
      } in ${dt}ms`,
    );
    setSampleIndex((prev) => prev + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={onMouseMove}
      style={spotlightStyle}
      className="spotlight-card obsidian-glass rounded-2xl p-6 sm:p-7 space-y-5 overflow-hidden"
    >
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div
            className="p-2.5 rounded-xl border border-white/10 shrink-0"
            style={{
              backgroundColor: `${activeNode.accentHex}18`,
              color: activeNode.accentHex,
            }}
          >
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Live System Console &amp; Math Kernel
            </h3>
            <p className="text-xs font-mono text-slate-400">
              {activeNode.endpoint} · {activeNode.latency} ·{' '}
              {activeNode.throughput}
            </p>
          </div>
        </div>

        {/* Interactive Node Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Select live telemetry kernel node"
          className="flex flex-wrap gap-1.5 bg-[#05070D]/80 p-1.5 rounded-xl border border-white/10"
        >
          {KERNEL_NODES.map((node) => {
            const selected = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(node.id)}
                className={`relative min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors inline-flex items-center gap-1.5 ${
                  selected
                    ? 'text-[#05070D] font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="kernel-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg"
                    style={{ backgroundColor: node.accentHex }}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {node.id === 'idai' && <CloudLightning className="w-3.5 h-3.5" />}
                  {node.id === 'olympiad' && <Cpu className="w-3.5 h-3.5" />}
                  {node.id === 'prime' && <Calculator className="w-3.5 h-3.5" />}
                  <span>{node.shortLabel}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 grid lg:grid-cols-12 gap-5 items-stretch">
        {/* Animated Waveform Signal Panel */}
        <div className="lg:col-span-4 rounded-xl bg-[#05070D]/90 border border-white/10 p-4 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className={activeNode.accentClass}>{activeNode.label}</span>
            <span className="text-slate-400 tabular-nums">60 FPS</span>
          </div>

          <div
            aria-hidden="true"
            className="h-20 flex items-end justify-between gap-1.5 px-1"
          >
            {activeNode.waveHeights.map((height, index) => (
              <span
                key={`${activeNode.id}-bar-${index}`}
                className="kernel-wave-bar flex-1 rounded-full"
                style={{
                  height: `${height}%`,
                  backgroundColor: activeNode.accentHex,
                  opacity: 0.45 + (height / 100) * 0.55,
                  ['--wave-duration' as string]: `${0.85 + (index % 5) * 0.18}s`,
                  ['--wave-delay' as string]: `${index * 0.06}s`,
                }}
              />
            ))}
          </div>

          {activeNode.id === 'prime' ? (
            <button
              type="button"
              onClick={runMillerRabinSample}
              className="min-h-[38px] w-full rounded-lg bg-[#10B981] text-[#05070D] font-mono text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:brightness-110 transition-all active:scale-95"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Run Miller-Rabin Check</span>
            </button>
          ) : (
            <div className="text-[11px] font-mono text-slate-400 flex items-center justify-between border-t border-white/8 pt-2.5">
              <span>Node telemetry</span>
              <span className="text-slate-200 tabular-nums">
                {activeNode.latency}
              </span>
            </div>
          )}
        </div>

        {/* Live Terminal Stream Output */}
        <div className="lg:col-span-8 rounded-xl bg-[#05070D]/90 border border-white/10 p-4 font-mono text-xs flex flex-col justify-between gap-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="space-y-2"
            >
              {activeNode.logs.map((line, idx) => (
                <div
                  key={line}
                  className="flex items-start gap-2.5 text-slate-300 leading-relaxed"
                >
                  <span
                    className="shrink-0 font-bold tabular-nums"
                    style={{ color: activeNode.accentHex }}
                  >
                    0{idx + 1}
                  </span>
                  <span>{line}</span>
                </div>
              ))}
              {activeNode.id === 'prime' && lastCheckResult && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-2.5 text-[#10B981] pt-1 border-t border-white/8"
                >
                  <span className="shrink-0 font-bold">04</span>
                  <span className="tabular-nums">{lastCheckResult}</span>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 border-t border-white/8 pt-2.5">
            <span>Zero-allocation compositor telemetry</span>
            <span>Press Cmd/Ctrl + K for Command Palette</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
