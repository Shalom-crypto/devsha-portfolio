// Wraps a section to declare its tone. Dark sections stay transparent so the
// fixed AmbientBackground's grid/glow texture shows through underneath.
// Light sections paint an opaque paper background over it.
export default function Tone({ tone = "dark", children }) {
  return (
    <div data-tone={tone} className={tone === "light" ? "relative bg-paper-50" : "relative"}>
      {children}
    </div>
  );
}
