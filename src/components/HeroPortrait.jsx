import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroPortrait({ containerRef }) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Subtle parallax while inside the hero only — no fixed/sticky positioning,
  // so the image scrolls away naturally with the section once past it.
  const y = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.6, 0]);

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <motion.img
        src="/images/hero-portrait.webp"
        alt=""
        style={{ y, scale, objectPosition: "center 10%" }}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1.06 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* gradient blend — darkens toward the text side and both edges so the
          photo reads as an integrated background, not a pasted-in image */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(100deg, rgba(12,11,10,0.97) 0%, rgba(12,11,10,0.88) 20%, rgba(12,11,10,0.42) 46%, rgba(12,11,10,0.08) 66%, rgba(12,11,10,0.28) 100%),
            linear-gradient(to top, rgba(12,11,10,0.96) 0%, rgba(12,11,10,0) 40%),
            linear-gradient(to bottom, rgba(12,11,10,0.6) 0%, rgba(12,11,10,0) 20%)
          `,
        }}
      />
    </motion.div>
  );
}
