const items = [
  "React",
  "Laravel",
  "Python",
  "Kotlin",
  "PHP",
  "Tailwind CSS",
  "MySQL",
  "CodeIgniter",
  "Flask",
  "Scikit-learn",
  "Framer Motion",
  "Vite",
  "Gemini AI",
  "After Effects",
  "Illustrator",
  "Git",
  "Exe",
  "Vibe Coding"
];

function Marquee() {
  const row = [...items, ...items];

  return (
    <div className="marquee-container relative overflow-hidden border-y border-[var(--color-border)] bg-[var(--color-surface)]/60 py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--color-background)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--color-background)] to-transparent" />

      <div className="animate-marquee flex w-max items-center gap-10">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-10 text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default Marquee;