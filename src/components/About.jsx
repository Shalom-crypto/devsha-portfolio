import { about } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Counter from "./Counter";

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={about.eyebrow} title={about.headline} />
          </div>

          <div className="lg:col-span-7 lg:pt-2">
            <div className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className="text-paper-200 text-[16px] sm:text-lg leading-relaxed">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <div className="mt-14 grid grid-cols-3 gap-6 sm:gap-10 pt-10 border-t border-white/10">
                {about.stats.map((s) => (
                  <div key={s.label}>
                    <Counter value={s.value} suffix={s.suffix} />
                    <p className="mt-2 font-mono text-[11px] tracking-wide text-paper-300 uppercase leading-snug">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
