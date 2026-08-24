import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, profile } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav.map((n) => document.querySelector(n.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-[90] flex justify-center"
      >
        <nav
          className={`mt-3 sm:mt-4 flex items-center justify-between gap-6 rounded-full border transition-all duration-500 ease-out ${
            scrolled
              ? "px-4 py-2 border-white/10 bg-ink-900/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.4)] w-[92%] sm:w-auto"
              : "px-5 py-3 border-white/5 bg-ink-900/30 backdrop-blur-md w-[94%] sm:w-auto"
          }`}
        >
          <a
            href="#home"
            data-cursor="link"
            className="font-display font-semibold tracking-tight text-paper-100 text-sm sm:text-base whitespace-nowrap flex items-center gap-2"
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-signal-bright shadow-[0_0_8px_2px_rgba(139,139,255,0.6)]" />
            {profile.name}
          </a>

          <ul className="hidden md:flex items-center gap-1 font-mono text-[13px]">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  data-cursor="link"
                  className={`relative px-3 py-1.5 rounded-full transition-colors duration-300 ${
                    active === item.href
                      ? "text-paper-100"
                      : "text-paper-300 hover:text-paper-100"
                  }`}
                >
                  {active === item.href && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-white/[0.06] border border-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            data-cursor="link"
            className="hidden md:inline-flex items-center gap-1.5 font-mono text-[12px] px-4 py-1.5 rounded-full bg-paper-100 text-ink-900 hover:bg-signal-bright hover:text-white transition-colors duration-300"
          >
            Let's talk
          </a>

          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden p-1.5 text-paper-100"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[95] bg-ink-950/98 backdrop-blur-2xl flex flex-col"
          >
            <div className="flex justify-between items-center px-6 py-5">
              <span className="font-display font-semibold text-paper-100">{profile.name}</span>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-1.5 text-paper-100"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            <ul className="flex flex-col justify-center flex-1 px-8 gap-2">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-4xl font-medium text-paper-100 hover:text-signal-bright transition-colors py-3 block"
                  >
                    <span className="font-mono text-sm text-paper-300 mr-3 align-middle">
                      0{i + 1}
                    </span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="px-8 py-6 border-t border-white/10 font-mono text-xs text-paper-300">
              status: available for work
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
