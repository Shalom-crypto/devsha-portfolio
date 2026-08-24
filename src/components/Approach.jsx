import { useState } from "react";
import { motion } from "framer-motion";
import { principles } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Approach() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="mb-16 max-w-2xl">
          <SectionHeading eyebrow="Process" title="How I approach problems.">
            Four steps, in order, every time, because skipping one is usually where projects go wrong.
          </SectionHeading>
        </div>

        <div className="flex flex-col lg:flex-row gap-2 lg:h-[420px]">
          {principles.map((p, i) => {
            const isActive = active === i;
            return (
              <Reveal key={p.num} delay={i * 0.06} className={isActive ? "lg:flex-[2.6]" : "lg:flex-1"} y={16}>
                <motion.div
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  data-cursor="link"
                  animate={{ flex: isActive ? 2.6 : 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative h-full min-h-[140px] lg:min-h-0 rounded-2xl border overflow-hidden cursor-pointer p-7 flex flex-col justify-between transition-colors duration-500 ${
                    isActive
                      ? "border-signal/40 bg-gradient-to-br from-signal/[0.10] to-transparent"
                      : "border-white/10 bg-white/[0.02] hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-sm transition-colors duration-300 ${isActive ? "text-signal-bright" : "text-paper-300/50"}`}>
                      {p.num}
                    </span>
                  </div>

                  <div>
                    <h3 className={`font-display transition-all duration-300 ${isActive ? "text-4xl sm:text-5xl mb-4" : "text-xl mb-0"} text-paper-100`}>
                      {p.title}
                    </h3>
                    <motion.p
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0, height: isActive ? "auto" : 0 }}
                      transition={{ duration: 0.35 }}
                      className="text-paper-300 leading-relaxed max-w-sm overflow-hidden"
                    >
                      {p.desc}
                    </motion.p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
