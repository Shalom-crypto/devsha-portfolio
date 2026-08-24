import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { contact, profile, social } from "../data/content";
import Reveal from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

function MagneticButton({ href, children, variant }) {
  const base =
    "relative inline-flex items-center gap-2 px-7 py-4 rounded-full font-medium text-sm transition-colors duration-300";
  const styles =
    variant === "primary"
      ? "bg-paper-100 text-ink-900 hover:bg-signal-bright hover:text-white"
      : "border border-white/15 text-paper-100 hover:border-white/30 hover:bg-white/[0.04]";

  const handleMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
  };
  const handleLeave = (e) => { e.currentTarget.style.transform = "translate(0,0)"; };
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

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 sm:py-44">
      <div className="mx-auto max-w-5xl px-6 sm:px-10 relative">
        {/* ambient glow, no box */}
        <div
          className="absolute inset-x-0 top-0 h-full opacity-70 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 20%, rgba(255,107,71,0.10), transparent 70%)" }}
        />

        <div className="relative text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] font-mono text-[11px] tracking-wide text-paper-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {profile.availability}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="font-display font-medium tracking-tight text-[clamp(2.6rem,7vw,5.6rem)] leading-[0.98] text-paper-100 max-w-4xl mx-auto">
              {contact.headline}
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl mx-auto text-paper-300 text-base sm:text-lg leading-relaxed">
              {contact.sub}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton href={contact.ctaPrimary.href} variant="primary">
                {contact.ctaPrimary.label} <ArrowUpRight size={16} />
              </MagneticButton>
              <MagneticButton href={contact.ctaSecondary.href} variant="ghost">
                {contact.ctaSecondary.label}
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-20 pt-10 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-sm text-paper-300">
              <a href={`mailto:${profile.email}`} data-cursor="link" className="flex items-center gap-2 hover:text-paper-100 transition-colors">
                <Mail size={15} /> {profile.email}
              </a>
              <a href={social.github} target="_blank" rel="noopener noreferrer" data-cursor="link" className="flex items-center gap-2 hover:text-paper-100 transition-colors">
                <GithubIcon size={15} /> GitHub
              </a>
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="link" className="flex items-center gap-2 hover:text-paper-100 transition-colors">
                <LinkedinIcon size={15} /> LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
