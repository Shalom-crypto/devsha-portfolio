import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { hero } from "../data/content";
import HeroPortrait from "./HeroPortrait";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const line = {
  hidden: { y: "110%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 sm:pt-32 overflow-hidden"
    >
      <HeroPortrait containerRef={sectionRef} />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm font-mono text-[11px] tracking-wide text-paper-300"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {hero.eyebrow}
          </motion.div>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="font-display tracking-tight text-[clamp(2.9rem,7.4vw,6.2rem)] leading-[0.98]"
          >
            {hero.headline.map((word, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  variants={line}
                  className={`inline-block ${
                    i === 1
                      ? "text-gradient font-medium"
                      : i === 0
                      ? "text-paper-100 font-light"
                      : "text-paper-100 font-semibold"
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-lg text-paper-300 text-base sm:text-lg leading-relaxed"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href={hero.ctaPrimary.href} variant="primary">
              {hero.ctaPrimary.label}
              <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href={hero.ctaSecondary.href} variant="ghost">
              {hero.ctaSecondary.label}
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* scroll indicator */}
      <motion.a
        href="#about"
        data-cursor="link"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="hidden sm:flex absolute z-10 bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-paper-300 hover:text-paper-100 transition-colors"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.span>
      </motion.a>
    </section>
  );
}

function MagneticButton({ href, children, variant }) {
  const base =
    "relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-medium text-sm transition-colors duration-300 will-change-transform";
  const styles =
    variant === "primary"
      ? "bg-paper-100 text-ink-900 hover:bg-signal-bright hover:text-white"
      : "border border-white/15 text-paper-100 hover:border-white/30 hover:bg-white/[0.04] backdrop-blur-sm";

  const handleMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };
  const handleLeave = (e) => {
    e.currentTarget.style.transform = "translate(0, 0)";
  };
  const isExternal = href?.startsWith("http");

  return (
    <a
      href={href}
      data-cursor="link"
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`${base} ${styles}`}
      style={{ transition: "transform 0.2s ease-out, background-color 0.3s, color 0.3s" }}
    >
      {children}
    </a>
  );
}
