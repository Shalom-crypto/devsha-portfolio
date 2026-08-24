import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { heroCodeLines } from "../data/content";

function useTypedLines(lines, active, speed = 22) {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (!active) return;
    setLineIdx(0);
    setCharIdx(0);
  }, [active]);

  useEffect(() => {
    if (!active || lineIdx >= lines.length) return;
    const current = lines[lineIdx].text;
    if (charIdx < current.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), speed);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIdx((l) => l + 1);
      setCharIdx(0);
    }, 420);
    return () => clearTimeout(t);
  }, [active, lineIdx, charIdx, lines, speed]);

  return { lineIdx, charIdx };
}

// Animated SVG waveform — cheap, GPU-friendly (single path morph via requestAnimationFrame-free CSS-driven offset)
function SignalTrace() {
  const points = 28;
  const path = useMemo(() => {
    const seeds = Array.from({ length: points }, (_, i) => Math.sin(i * 0.7) * 0.5 + Math.sin(i * 1.9) * 0.3);
    return seeds;
  }, []);

  return (
    <svg viewBox="0 0 280 48" className="w-full h-12" preserveAspectRatio="none" aria-hidden="true">
      <motion.polyline
        points={path.map((v, i) => `${(i / (points - 1)) * 280},${24 + v * 16}`).join(" ")}
        fill="none"
        stroke="#FF6B47"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
      />
    </svg>
  );
}

export default function SignalPanel({ inView }) {
  const { lineIdx, charIdx } = useTypedLines(heroCodeLines, inView);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setPulse((p) => p + 1), 3200);
    return () => clearInterval(t);
  }, [inView]);

  return (
    <div className="relative w-full max-w-md">
      {/* companion collage card — sits behind, offset, creates depth without 3D gimmicks */}
      <motion.div
        initial={{ opacity: 0, x: 26, y: -18, rotate: -3 }}
        animate={inView ? { opacity: 1, x: 0, y: 0, rotate: -3 } : {}}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -top-8 -right-6 w-40 sm:w-48 rounded-xl border border-white/10 bg-ink-800/50 backdrop-blur-md p-4 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.5)] -z-10"
      >
        <p className="font-mono text-[9px] tracking-widest uppercase text-paper-300/50 mb-2">Uptime</p>
        <div className="flex items-end gap-[3px] h-8">
          {[0.3, 0.55, 0.4, 0.8, 0.5, 0.9, 0.65, 1, 0.7, 0.85].map((h, i) => (
            <motion.span
              key={i}
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.9 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
              style={{ height: `${h * 100}%`, transformOrigin: "bottom" }}
              className="flex-1 rounded-sm bg-amber/40"
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        {/* ambient glow */}
        <div
          className="absolute -inset-8 rounded-3xl opacity-50 blur-2xl -z-10"
          style={{ background: "radial-gradient(circle at 25% 20%, rgba(255,107,71,0.28), transparent 65%)" }}
        />

        <div className="rounded-2xl border border-white/10 bg-ink-800/60 backdrop-blur-xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.6)] overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06]">
            <span className="font-mono text-[10px] tracking-widest uppercase text-paper-300/60">
              Signal
            </span>
            <span className="flex items-center gap-2 font-mono text-[10px] text-paper-300/60">
              <motion.span
                key={pulse}
                initial={{ scale: 0.6, opacity: 0.4 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-1.5 h-1.5 rounded-full bg-emerald-400"
              />
              live
            </span>
          </div>

          <div className="px-5 pt-4">
            <SignalTrace />
          </div>

          <div className="px-5 pb-5 pt-1 font-mono text-[13px] leading-[1.9]">
            {heroCodeLines.map((l, i) => {
              const done = i < lineIdx;
              const active = i === lineIdx;
              const text = done ? l.text : active ? l.text.slice(0, charIdx) : "";
              if (!done && !active) return null;
              return (
                <div key={i} className="flex gap-2.5">
                  <span className="text-signal shrink-0">›</span>
                  <span className="text-paper-200">
                    {formatLine(text)}
                    {active && charIdx < l.text.length && (
                      <span className="inline-block w-[6px] h-[13px] bg-signal-bright ml-0.5 translate-y-[1px] animate-blink" />
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function formatLine(text) {
  if (text.includes("→")) {
    const [label, value] = text.split("→");
    return (
      <>
        <span className="text-paper-300">{label}→</span>
        <span className="text-amber">{value}</span>
      </>
    );
  }
  return text;
}
