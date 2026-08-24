import { useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { projects } from "../data/content";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ProjectArt from "./ProjectArt";
import { GithubIcon } from "./BrandIcons";

function TechBadge({ children, delay = 0 }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/10 text-paper-300 group-hover:border-signal/40 group-hover:text-paper-100 transition-colors duration-300"
    >
      {children}
    </motion.span>
  );
}

// Shows the real screenshot when project.image is set, otherwise falls back
// to the generated placeholder art. This is the only place that decision is made.
function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        loading="lazy"
      />
    );
  }
  return <ProjectArt id={project.id} layout={project.layout} />;
}

// Editorial, card-less horizontal feature — the strongest project gets the most space and no box.
function FeatureProject({ project, onOpen }) {
  return (
    <Reveal>
      <button onClick={() => onOpen(project)} data-cursor="project" className="group relative w-full text-left block">
        <div className="relative w-full aspect-[16/8] sm:aspect-[16/6] rounded-2xl overflow-hidden mb-8">
          <ProjectVisual project={project} />
          <div className="absolute bottom-5 right-5 w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
            <ArrowUpRight size={18} className="text-paper-100" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-3 font-mono text-xs text-paper-300">
              <span className="text-signal-bright">{project.id}</span>
              <span className="w-6 h-px bg-white/20" />
              {project.tag}
            </div>
            <h3 className="font-display font-medium text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.05] text-paper-100 group-hover:translate-x-1 transition-transform duration-500 flex items-center gap-3">
              {project.title}
              <ArrowUpRight size={26} className="text-paper-300/50 group-hover:text-signal-bright transition-colors duration-300" />
            </h3>
          </div>
          <p className="text-paper-300 leading-relaxed max-w-sm">{project.description}</p>
        </div>

        <div className="flex flex-wrap gap-2 pt-6">
          {project.stack.map((t, i) => (
            <TechBadge key={t} delay={i * 0.05}>{t}</TechBadge>
          ))}
        </div>
      </button>
    </Reveal>
  );
}

// Compact card used for the remaining projects — vertical or split, still bordered but visually distinct from each other.
function CardProject({ project, onOpen }) {
  const isSplit = project.layout === "split";
  return (
    <Reveal>
      <button
        onClick={() => onOpen(project)}
        data-cursor="project"
        className={`group relative w-full text-left rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.035] transition-colors duration-500 overflow-hidden h-full ${
          isSplit ? "grid sm:grid-cols-2" : "flex flex-col"
        }`}
      >
        <div className={isSplit ? "relative aspect-[4/3] sm:aspect-auto" : "relative aspect-[16/10]"}>
          <ProjectVisual project={project} />
          <div className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
            <ArrowUpRight size={16} className="text-paper-100" />
          </div>
        </div>

        <div className="p-7 sm:p-8 flex flex-col justify-center flex-1">
          <div className="flex items-center gap-3 mb-3 font-mono text-xs text-paper-300">
            <span className="text-signal-bright">{project.id}</span>
            <span className="w-6 h-px bg-white/20" />
            {project.tag}
          </div>
          <h3 className="font-display text-2xl text-paper-100 mb-2.5">{project.title}</h3>
          <p className="text-sm text-paper-300 leading-relaxed mb-5">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <TechBadge key={t}>{t}</TechBadge>
            ))}
          </div>
        </div>
      </button>
    </Reveal>
  );
}

function ProjectModal({ project, onClose }) {
  const modal = (
    <AnimatePresence>
      {project && (
        <motion.div
          data-tone="dark"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink-950/85 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl border border-white/10 bg-ink-800 shadow-2xl"
          >
            <button
              onClick={onClose}
              data-cursor="link"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-paper-100 hover:bg-white/10 transition-colors z-10"
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <div className="relative aspect-[16/9]">
              <ProjectVisual project={project} />
            </div>

            <div className="px-7 sm:px-9 py-9">
              <div className="flex items-center gap-3 mb-4 font-mono text-xs text-paper-300">
                <span className="text-signal-bright">{project.id}</span>
                <span className="w-6 h-px bg-white/20" />
                {project.tag}
              </div>
              <h3 className="font-display text-3xl text-paper-100 mb-4">{project.title}</h3>
              <p className="text-paper-200 leading-relaxed mb-6">{project.description}</p>

              <div className="grid sm:grid-cols-2 gap-5 mb-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-paper-300/60 mb-1.5">Problem solved</p>
                  <p className="text-sm text-paper-200 leading-relaxed">{project.problem}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-paper-300/60 mb-1.5">My role</p>
                  <p className="text-sm text-paper-200 leading-relaxed">{project.role}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.stack.map((t) => (
                  <TechBadge key={t}>{t}</TechBadge>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-paper-100 text-ink-900 text-sm font-medium hover:bg-signal-bright hover:text-white transition-colors"
                >
                  Live Demo <ArrowUpRight size={15} />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-paper-100 text-sm font-medium hover:border-white/30 hover:bg-white/[0.04] transition-colors"
                >
                  <GithubIcon size={15} /> GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modal, document.body);
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const [feature, ...rest] = projects;

  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="mb-16 max-w-2xl">
          <SectionHeading eyebrow="Projects" title="Selected work.">
            A few projects that show how I think and build. Replace these placeholders with your own case studies.
          </SectionHeading>
        </div>

        <div className="flex flex-col gap-24">
          {feature && <FeatureProject project={feature} onOpen={setSelected} />}

          {rest.length > 0 && (
            <div className="grid sm:grid-cols-2 gap-6">
              {rest.map((project) => (
                <CardProject key={project.id} project={project} onOpen={setSelected} />
              ))}
            </div>
          )}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
