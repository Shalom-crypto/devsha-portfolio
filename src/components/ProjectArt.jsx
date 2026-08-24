import { motion } from "framer-motion";

// Deterministic, intentional generative compositions — one per project id.
// No stock imagery, no "missing image" language — this is the placeholder
// system itself, designed to look considered until real screenshots replace it.

function VariantA({ id }) {
  return (
    <div className="absolute inset-0">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, #1E1B19 0%, #151312 60%)" }}
      />
      <div
        className="absolute inset-0 opacity-70 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        style={{ background: "linear-gradient(120deg, rgba(255,107,71,0.28) 0%, transparent 45%)" }}
      />
      <div className="absolute inset-0 grid-backdrop opacity-30" />
      <span className="absolute -bottom-6 -right-3 font-display font-bold text-[9rem] leading-none text-white/[0.04] select-none">
        {id}
      </span>
    </div>
  );
}

function VariantB({ id }) {
  return (
    <div className="absolute inset-0">
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 30% 25%, rgba(127,231,209,0.16), transparent 55%), #151312" }}
      />
      <svg className="absolute inset-0 w-full h-full opacity-40 transition-transform duration-700 ease-out group-hover:scale-[1.08]" viewBox="0 0 200 200" preserveAspectRatio="none">
        {[30, 55, 80, 105].map((r) => (
          <circle key={r} cx="100" cy="80" r={r} fill="none" stroke="#FF8A66" strokeWidth="0.5" opacity={0.5} />
        ))}
      </svg>
      <span className="absolute -bottom-6 -right-3 font-display font-bold text-[9rem] leading-none text-white/[0.04] select-none">
        {id}
      </span>
    </div>
  );
}

function VariantC({ id }) {
  return (
    <div className="absolute inset-0">
      <div
        className="absolute inset-0"
        style={{ background: "#151312" }}
      />
      <div
        className="absolute inset-0 opacity-50 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,138,102,0.5) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          maskImage: "radial-gradient(circle at 35% 30%, black 0%, transparent 65%)",
        }}
      />
      <span className="absolute -bottom-6 -right-3 font-display font-bold text-[9rem] leading-none text-white/[0.04] select-none">
        {id}
      </span>
    </div>
  );
}

const variants = { horizontal: VariantA, vertical: VariantB, split: VariantC };

export default function ProjectArt({ id, layout }) {
  const Variant = variants[layout] || VariantA;
  return (
    <div className="group relative w-full h-full overflow-hidden">
      <Variant id={id} />
      <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />
    </div>
  );
}
