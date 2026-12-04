export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#07070A]"
    >
      {/* Violet top-left mesh glow */}
      <div className="absolute -top-[22%] -left-[12%] h-[680px] w-[680px] rounded-full bg-violet-600/20 blur-[140px]" />

      {/* Electric blue top-right mesh glow */}
      <div className="absolute -top-[10%] -right-[10%] h-[600px] w-[600px] rounded-full bg-blue-600/16 blur-[140px]" />

      {/* Subtle cyan center-bottom accent glow */}
      <div className="absolute top-[42%] left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[160px]" />

      {/* Subtle perspective grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 15%, black 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 15%, black 20%, transparent 80%)",
        }}
      />

      {/* Film grain / noise overlay */}
      <div className="noise-overlay absolute inset-0 opacity-[0.03]" />
    </div>
  );
}
