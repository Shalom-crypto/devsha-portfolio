import { profile, nav, social, footer } from "../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div>
            <div className="font-display font-semibold text-lg text-paper-100 flex items-center gap-2 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-signal-bright shadow-[0_0_8px_2px_rgba(139,139,255,0.6)]" />
              {profile.name}
            </div>
            <p className="text-sm text-paper-300">{profile.role}</p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-paper-300">
            {nav.map((item) => (
              <a key={item.href} href={item.href} data-cursor="link" className="hover:text-paper-100 transition-colors">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-5 font-mono text-sm text-paper-300">
            <a href={social.github} target="_blank" rel="noopener noreferrer" data-cursor="link" className="hover:text-paper-100 transition-colors">GitHub</a>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="link" className="hover:text-paper-100 transition-colors">LinkedIn</a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-mono text-xs text-paper-300/60">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-paper-300/60 flex items-center gap-1.5">
            {footer.tagline}
            <span className="inline-block w-1.5 h-3 bg-signal-bright/70 animate-blink" />
          </p>
        </div>
      </div>
    </footer>
  );
}
