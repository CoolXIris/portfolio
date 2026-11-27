import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, MousePointer2 } from "lucide-react";
import SectionBackground from "../components/SectionBackground";
import CountUp from "../components/CountUp";
import { useSite } from "../context/SiteContext";

function Typewriter({ words }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let delay = deleting ? 45 : 90;

    if (!deleting && text === current) {
      delay = 1600;
    } else if (deleting && text === "") {
      delay = 350;
    }

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((value) => value + 1);
      } else {
        setText(
          current.substring(0, text.length + (deleting ? -1 : 1))
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return (
    <span className="text-[var(--color-secondary)]">
      {text}
      <span className="animate-caret ml-0.5 font-light text-violet-400">|</span>
    </span>
  );
}

function Hero() {
  const { t } = useSite();

  const stats = [
    { value: 13, suffix: "+", label: t.hero.statsProjects },
    { value: 20, suffix: "+", label: t.hero.statsTech },
    { value: 3.92, decimals: 2, label: t.hero.statsGpa },
  ];

  return (
    <section
      id="home"
      className="theme-background theme-primary relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <SectionBackground variant="grid" />

      <div className="pointer-events-none absolute left-1/4 top-1/3 h-80 w-80 animate-drift-a rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-72 w-72 animate-drift-b rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
        {/* LEFT — Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.9 }}
        >
          {/* Label */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-violet-500 to-cyan-400" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-500">
              {t.hero.eyebrow}
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-heading max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-[var(--color-primary)] sm:text-6xl lg:text-7xl xl:text-8xl">
            {t.hero.titleFirst}
            <br />
            <span className="animated-gradient-text bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {t.hero.titleSecond}
            </span>
          </h1>

          {/* Typewriter Role */}
          <p className="mt-5 font-heading text-lg font-medium sm:text-xl">
            <Typewriter words={t.hero.roles} />
          </p>

          {/* Description */}
          <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--color-secondary)] sm:text-lg">
            {t.hero.description}
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <motion.a
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-shadow duration-300 hover:shadow-xl hover:shadow-violet-500/40"
            >
              {t.hero.viewWork}
              <ArrowUpRight
                size={17}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>

            <motion.a
              href={import.meta.env.BASE_URL + "CV_Nur.pdf"}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/40 px-6 py-3 text-sm font-semibold text-[var(--color-primary)] transition-all duration-300 hover:border-violet-500/60 hover:bg-violet-500/10"
            >
              <Download size={16} strokeWidth={1.8} />
              {t.hero.downloadCv}
            </motion.a>
          </div>

          {/* Stats */}
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-[var(--color-border)] pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-3xl font-bold text-[var(--color-primary)] sm:text-4xl">
                  <CountUp
                    to={stat.value}
                    decimals={stat.decimals || 0}
                    suffix={stat.suffix || ""}
                  />
                </p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--color-muted)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — Profile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[100px]" />

          {/* Rotating dashed ring */}
          <div className="animate-spin-slow absolute left-1/2 top-1/2 h-[112%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-violet-500/20" />

          {/* Main Profile Card */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto aspect-[4/5] w-[78%] max-w-sm overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-card)] shadow-2xl shadow-violet-950/20"
          >
            <img
              src={import.meta.env.BASE_URL + "profile1.png"}
              alt="Muhammad Nur Syahputra"
              className="h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/80 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-violet-300">
                MNUR.
              </p>
              <p className="mt-2 font-heading text-xl font-semibold text-white">
                {t.hero.tagline}
              </p>
            </div>
          </motion.div>

          {/* Floating Card — Top Right */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
            transition={{
              opacity: { delay: 1.5, duration: 0.5 },
              x: { delay: 1.5, duration: 0.5 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute right-0 top-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 px-4 py-3 shadow-xl backdrop-blur-md"
          >
            <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]">
              {t.hero.focus}
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--color-primary)]">
              {t.hero.focusValue}
            </p>
          </motion.div>

          {/* Floating Card — Bottom Left */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
            transition={{
              opacity: { delay: 1.7, duration: 0.5 },
              x: { delay: 1.7, duration: 0.5 },
              y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
            }}
            className="absolute bottom-12 left-0 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 px-4 py-3 shadow-xl backdrop-blur-md"
          >
            <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]">
              {t.hero.basedIn}
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--color-primary)]">
              {t.hero.basedInValue}
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[var(--color-muted)] transition-colors hover:text-violet-400 sm:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">
          {t.hero.scroll}
        </span>
        <MousePointer2 size={16} className="animate-bounce-soft" />
      </motion.a>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-background)] to-transparent" />
    </section>
  );
}

export default Hero;