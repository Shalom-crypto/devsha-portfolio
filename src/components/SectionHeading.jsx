import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, index, title, align = "left", children }) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <Reveal>
        <div className={`flex items-center gap-3 mb-6 font-mono text-xs tracking-widest uppercase text-paper-300/70 ${align === "center" ? "justify-center" : ""}`}>
          {index && <span className="text-signal-bright">{index}</span>}
          <span className="w-8 h-px bg-white/15" />
          {eyebrow}
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display font-medium tracking-tight text-[clamp(2.3rem,5.2vw,4rem)] leading-[1.02] text-paper-100">
          {title}
        </h2>
      </Reveal>
      {children && (
        <Reveal delay={0.16}>
          <div className="mt-5 max-w-xl text-paper-300 leading-relaxed">{children}</div>
        </Reveal>
      )}
    </div>
  );
}
