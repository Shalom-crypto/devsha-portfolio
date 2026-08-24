import { useState } from "react";
import { motion } from "framer-motion";
import { skills } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  const [active, setActive] = useState(null);

  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="mb-16 max-w-2xl">
          <SectionHeading eyebrow="Skills" title="Tools I build with.">
            A working set, the languages and systems I reach for when turning an idea into software.
          </SectionHeading>
        </div>

        <div
          className="border-t border-white/10"
          onMouseLeave={() => setActive(null)}
        >
          {skills.map((skill, i) => {
            const isActive = active === i;
            const isDimmed = active !== null && !isActive;
            return (
              <Reveal key={skill.name} delay={i * 0.03} y={14}>
                <div
                  onMouseEnter={() => setActive(i)}
                  data-cursor="link"
                  className="group relative border-b border-white/10 py-5 sm:py-6 cursor-default"
                >
                  <div className="flex items-baseline justify-between gap-6">
                    <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors duration-300 shrink-0 ${
                          isActive ? "text-signal-bright" : "text-paper-300/40"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <motion.h3
                        animate={{
                          x: isActive ? 10 : 0,
                          opacity: isDimmed ? 0.35 : 1,
                        }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="font-display font-medium text-[clamp(1.6rem,4vw,3rem)] leading-none text-paper-100 truncate"
                      >
                        {skill.name}
                      </motion.h3>
                    </div>

                    <span
                      className={`hidden sm:block font-mono text-[11px] tracking-widest uppercase shrink-0 transition-colors duration-300 ${
                        isActive ? "text-paper-200" : "text-paper-300/40"
                      }`}
                    >
                      {skill.category}
                    </span>
                  </div>

                  <motion.div
                    initial={false}
                    animate={{
                      height: isActive ? "auto" : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pt-3 pl-0 sm:pl-[3.5rem] max-w-md text-sm text-paper-300 leading-relaxed">
                      {skill.desc}
                    </p>
                  </motion.div>

                  {/* sweep highlight on hover */}
                  <motion.span
                    initial={false}
                    animate={{ scaleX: isActive ? 1 : 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute bottom-0 left-0 right-0 h-px bg-signal-bright origin-left"
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
