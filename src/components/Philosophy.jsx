import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const line1 = "Good software works.";
const line2 = "Great software feels effortless.";

function AnimatedWords({ text, progress, start, end, highlight }) {
  const words = text.split(" ");
  return (
    <span className="inline">
      {words.map((word, i) => {
        const segStart = start + ((end - start) * i) / words.length;
        const segEnd = start + ((end - start) * (i + 1)) / words.length;
        return (
          <Word key={i} word={word} progress={progress} start={segStart} end={segEnd} highlight={highlight} />
        );
      })}
    </span>
  );
}

function Word({ word, progress, start, end, highlight }) {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  const color = highlight ? "#D14F2F" : undefined;
  return (
    <motion.span style={{ opacity, color }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

export default function Philosophy() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.35"],
  });

  return (
    <section ref={ref} className="relative py-40 sm:py-52">
      <div className="mx-auto max-w-5xl px-6 sm:px-10 text-center">
        <p className="font-display font-medium tracking-tight text-[clamp(2.2rem,7vw,5rem)] leading-[1.12]">
          <AnimatedWords text={line1} progress={scrollYProgress} start={0} end={0.5} />
          <br />
          <AnimatedWords text={line2} progress={scrollYProgress} start={0.5} end={1} highlight />
        </p>
      </div>
    </section>
  );
}
