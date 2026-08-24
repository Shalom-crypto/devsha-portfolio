import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

export default function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  const numeric = parseInt(String(value).replace(/\D/g, ""), 10);
  const isPlaceholder = String(value).includes("[");

  useEffect(() => {
    if (!inView || isPlaceholder || isNaN(numeric)) return;
    const controls = animate(0, numeric, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, numeric, isPlaceholder]);

  return (
    <span ref={ref} className="font-display font-medium text-[clamp(2.4rem,4.5vw,3.6rem)] text-paper-100 tabular-nums">
      {isPlaceholder ? value : display}
      <span className="text-signal-bright">{suffix}</span>
    </span>
  );
}
