export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ink-900" aria-hidden="true">
      {/* Base grid */}
      <div className="absolute inset-0 grid-backdrop opacity-50" />

      {/* Radial vignette so grid fades toward edges */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, transparent 0%, #0C0B0A 75%)",
        }}
      />

      {/* Soft glow — single dominant warm source, one cool counterpoint, kept asymmetric */}
      <div
        className="absolute top-[-14%] left-[6%] w-[46rem] h-[46rem] rounded-full opacity-[0.13] blur-[130px] animate-float-slower"
        style={{ background: "radial-gradient(circle, #FF6B47 0%, transparent 70%)" }}
      />
      <div
        className="absolute top-[42%] right-[-8%] w-[28rem] h-[28rem] rounded-full opacity-[0.08] blur-[110px] animate-float-slow"
        style={{ background: "radial-gradient(circle, #7FE7D1 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-[-18%] left-[28%] w-[32rem] h-[32rem] rounded-full opacity-[0.06] blur-[130px] animate-float-slower"
        style={{ background: "radial-gradient(circle, #FF8A66 0%, transparent 70%)" }}
      />
    </div>
  );
}
