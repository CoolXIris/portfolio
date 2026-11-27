import { motion } from "framer-motion";
import { Award, GraduationCap, Users, BriefcaseBusiness } from "lucide-react";
import SectionBackground from "../components/SectionBackground";
import CountUp from "../components/CountUp";
import { useSite } from "../context/SiteContext";

function Education() {
  const { t, language } = useSite();

  const highlights = [
    {
      icon: Award,
      title: { en: "GPA", id: "IPK" },
      value: "3.92 / 4.00",
    },
    {
      icon: Users,
      title: { en: "Teaching Assistant", id: "Asisten Dosen" },
      value: { en: "Academic Support", id: "Dukungan Akademik" },
    },
    {
      icon: BriefcaseBusiness,
      title: { en: "Project Management", id: "Manajemen Proyek" },
      value: { en: "Team & Project", id: "Tim & Proyek" },
    },
  ];

  const pick = (value) => (typeof value === "string" ? value : value[language]);

  return (
    <section
      id="education"
      className="theme-background theme-primary relative border-t border-[var(--color-border)] py-24 sm:py-28 lg:py-32"
    >
      <SectionBackground variant="timeline" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"
        >
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-violet-500">
              <span className="h-px w-8 bg-gradient-to-r from-violet-500 to-cyan-400" />
              {t.education.eyebrow}
            </p>
          </div>

          <div>
            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-[var(--color-primary)] sm:text-5xl lg:text-6xl">
              {t.education.titleFirst}
              <br />
              <span className="text-[var(--color-muted)]">
                {t.education.titleSecond}
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-secondary)] sm:text-lg">
              {t.education.description}
            </p>
          </div>
        </motion.div>

        {/* Main Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)]"
        >
          <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 animate-drift-a rounded-full bg-violet-600/10 blur-[100px]" />

          <div className="relative z-10 p-7 sm:p-9 lg:p-12">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-5">
                <motion.div
                  whileHover={{ rotate: -8, scale: 1.05 }}
                  className="rounded-2xl border border-violet-500/20 bg-violet-500/10 p-3.5 text-violet-400"
                >
                  <GraduationCap size={25} strokeWidth={1.6} />
                </motion.div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]">
                    2022 — 2026
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[var(--color-primary)] sm:text-3xl">
                    Politeknik Negeri Sriwijaya
                  </h3>
                  <p className="mt-2 text-sm text-violet-500">
                    Diploma 4 — {language === "id" ? "Manajemen Informatika" : "Informatics Management"}
                  </p>
                </div>
              </div>

              <span className="w-fit rounded-full border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-2 text-xs font-medium text-[var(--color-secondary)]">
                Palembang, Indonesia
              </span>
            </div>

            <div className="my-10 h-px bg-[var(--color-border)]" />

            {/* Highlights */}
            <div className="grid gap-4 sm:grid-cols-3">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title.en}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-5 transition-colors duration-300 hover:border-violet-500/40 sm:p-6"
                  >
                    <Icon size={18} strokeWidth={1.7} className="text-violet-400" />
                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
                      {pick(item.title)}
                    </p>
                    <p className="mt-2 text-sm font-medium text-[var(--color-primary)]">
                      {pick(item.value)}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-6 text-[var(--color-muted)]">
                {language === "id"
                  ? "Berfokus pada sistem informasi, pengembangan web, data, dan teknologi digital."
                  : "Focused on information systems, web development, data, and digital technology."}
              </p>

              <span className="font-heading text-sm font-semibold text-[var(--color-secondary)]">
                <CountUp to={3.92} decimals={2} /> / 4.00 {language === "id" ? "IPK" : "GPA"}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Education;