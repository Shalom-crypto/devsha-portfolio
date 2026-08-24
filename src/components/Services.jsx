import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Services" title="What I can build for you.">
              From a landing page to a full product, here's where I'm most useful.
            </SectionHeading>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 lg:gap-x-16">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 0.05} y={18}>
              <a
                href="#contact"
                data-cursor="link"
                className="group relative flex items-start justify-between gap-6 py-6 border-b border-white/10"
              >
                <div className="flex items-start gap-5">
                  <span className="font-mono text-[11px] text-paper-300/40 pt-1.5 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl text-paper-100 mb-1.5 group-hover:text-signal-bright transition-colors duration-300">
                      {s.title}
                    </h3>
                    <p className="text-sm text-paper-300 leading-relaxed max-w-xs">{s.desc}</p>
                  </div>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-paper-300/30 group-hover:text-signal-bright group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0 mt-1.5"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
