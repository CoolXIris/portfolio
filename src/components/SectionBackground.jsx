const particles = [
  { left: "8%", top: "18%", size: 3, delay: "0s" },
  { left: "22%", top: "64%", size: 2, delay: "1.4s" },
  { left: "37%", top: "30%", size: 2, delay: "2.8s" },
  { left: "55%", top: "72%", size: 3, delay: "0.9s" },
  { left: "68%", top: "22%", size: 2, delay: "3.6s" },
  { left: "81%", top: "55%", size: 3, delay: "2.1s" },
  { left: "92%", top: "35%", size: 2, delay: "4.4s" },
  { left: "47%", top: "12%", size: 2, delay: "5.2s" },
];

function Particles() {
  return (
    <>
      {particles.map((particle, index) => (
        <span
          key={index}
          className="animate-particle absolute rounded-full bg-violet-400/50"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
          }}
        />
      ))}
    </>
  );
}

function SectionBackground({ variant = "grid", className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {variant === "grid" && (
        <>
          <div className="section-grid absolute inset-0" />

          <div className="section-glow section-glow-purple animate-drift-a absolute -left-40 top-1/4 h-96 w-96 rounded-full" />

          <div className="section-glow section-glow-cyan animate-drift-b absolute -right-40 bottom-0 h-96 w-96 rounded-full" />

          <Particles />
        </>
      )}

      {variant === "soft" && (
        <>
          <div className="section-glow section-glow-purple animate-drift-a absolute left-1/4 top-0 h-80 w-80 rounded-full" />

          <div className="section-glow section-glow-cyan animate-drift-b absolute bottom-0 right-1/4 h-72 w-72 rounded-full" />

          <Particles />
        </>
      )}

      {variant === "radial" && (
        <>
          <div className="section-radial absolute inset-0" />
          <Particles />
        </>
      )}

      {variant === "timeline" && (
        <>
          <div className="section-grid absolute inset-0" />

          <div className="section-glow section-glow-purple animate-drift-a absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full" />

          <Particles />
        </>
      )}

      {variant === "contact" && (
        <>
          <div className="section-grid absolute inset-0" />

          <div className="section-glow section-glow-purple animate-drift-a absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full" />

          <div className="section-glow section-glow-cyan animate-drift-b absolute left-1/3 top-1/3 h-72 w-72 rounded-full" />

          <Particles />
        </>
      )}
    </div>
  );
}

export default SectionBackground;