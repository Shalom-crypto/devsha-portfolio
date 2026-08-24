import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { timeline } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.4"],
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="mb-16 max-w-2xl">
          <SectionHeading eyebrow="Experience" title="How I got here.">
            Not a resume of companies, more a record of what I've been building and learning.
          </SectionHeading>
        </div>

        <div ref={containerRef} className="relative max-w-2xl">
          {/* base line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-white/10" />
          {/* animated progress line */}
          <motion.div
            style={{ scaleY: pathLength, transformOrigin: "top" }}
            className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-signal-bright via-signal to-amber"
          />

          <div className="space-y-14">
            {timeline.map((item, i) => (
              <Reveal key={i} delay={i * 0.05} className="relative pl-10">
                <span className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-ink-900 border-2 border-signal-bright flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal-bright" />
                </span>

                <div className="font-mono text-xs tracking-wide text-amber mb-2">{item.period}</div>
                <h3 className="font-display text-xl sm:text-2xl text-paper-100 mb-2.5">{item.title}</h3>
                <p className="text-paper-300 leading-relaxed mb-4 max-w-lg">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/10 text-paper-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
