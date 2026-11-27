import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  CalendarDays,
  Download,
  FileText,
  Trophy,
} from "lucide-react";
import SectionBackground from "../components/SectionBackground";
import { useSite } from "../context/SiteContext";

const recognitions = [
  {
    id: "toefl",
    number: "01",
    year: "2026",
    type: "certificate",
    typeLabel: { en: "Language Certification", id: "Sertifikasi Bahasa" },
    title: { en: "TOEFL Certificate", id: "Sertifikat TOEFL" },
    organization: "Central Course",
    period: "Sep 2026 — Sep 2028",
    icon: BadgeCheck,
    certificateFile: import.meta.env.BASE_URL + "certificates/sertifikat-toefl.pdf",
    score: "TOEFL Score 567",
    description: {
      en: "I earned this certificate after taking an online TOEFL test organized by Central Course.",
      id: "Sertifikat ini saya peroleh setelah mengikuti tes TOEFL secara online yang diselenggarakan oleh Central Course.",
    },
    detail: {
      en: "The test assesses Listening Comprehension, Structure & Written Expression, and Reading Comprehension, with a total score of 567.",
      id: "Tes ini menguji kompetensi Listening Comprehension, Structure & Written Expression, serta Reading Comprehension dengan total nilai 567.",
    },
    highlights: [
      "Listening Comprehension",
      "Structure & Written Expression",
      "Reading Comprehension",
    ],
  },
  {
    id: "project-award",
    number: "02",
    year: "2024",
    type: "achievement",
    typeLabel: { en: "Academic & Team Achievement", id: "Pencapaian Akademik & Tim" },
    title: { en: "Best Group Project", id: "Project Kelompok Terbaik" },
    organization: "SINTAK HMJ Manajemen Informatika — Politeknik Negeri Sriwijaya",
    period: { en: "January 2024", id: "Januari 2024" },
    icon: Trophy,
    certificateFile: import.meta.env.BASE_URL + "certificates/sertifikat-sintak.pdf",
    score: "Project Manager",
    description: {
      en: "Won the Best Website Design award for an Online Game Top-Up concept at the SINTAK event of the Informatics Management Student Association, Sriwijaya State Polytechnic.",
      id: "Meraih penghargaan Desain Website Terbaik untuk konsep Top Up Game Online pada kegiatan SINTAK HMJ Manajemen Informatika Politeknik Negeri Sriwijaya.",
    },
    detail: {
      en: "This award reflects collaboration, coordination, and work efficiency — completing the entire design project within three days.",
      id: "Penghargaan ini menunjukkan kemampuan kolaborasi, koordinasi, dan efisiensi kerja dengan menyelesaikan seluruh proyek desain dalam waktu tiga hari.",
    },
    highlights: ["Project Manager", "Website Design", "Team Collaboration"],
  },
];

const pick = (value, language) =>
  typeof value === "string" ? value : value[language];

function RecognitionCard({ item, index, t, language }) {
  const Icon = item.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: index * 0.12 }}
      className="group relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors duration-300 hover:border-violet-500/40"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-600/10 opacity-0 blur-[90px] transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10 p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <motion.div
              whileHover={{ rotate: 8, scale: 1.05 }}
              className="rounded-2xl border border-violet-500/20 bg-violet-500/10 p-3.5 text-violet-400"
            >
              <Icon size={24} strokeWidth={1.6} />
            </motion.div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-violet-500">
                  {t.recognition[item.type]}
                </span>
                <span className="h-1 w-1 rounded-full bg-[var(--color-muted)]" />
                <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                  {pick(item.typeLabel, language)}
                </span>
              </div>

              <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[var(--color-primary)] sm:text-3xl">
                {pick(item.title, language)}
              </h3>

              <p className="mt-2 max-w-xl text-sm font-medium leading-6 text-violet-500">
                {item.organization}
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-2 text-xs font-medium text-[var(--color-secondary)]">
            {item.year}
          </span>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-y border-[var(--color-border)] py-4">
          <div className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
            <CalendarDays size={15} strokeWidth={1.7} />
            {pick(item.period, language)}
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
            <Award size={15} strokeWidth={1.7} />
            {item.score}
          </div>
        </div>

        <div className="mt-7 grid gap-7 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-sm leading-7 text-[var(--color-secondary)]">
              {pick(item.description, language)}
            </p>
            <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
              {pick(item.detail, language)}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)]/60 p-5">
            <div className="mb-4 flex items-center gap-2">
              <FileText size={16} strokeWidth={1.7} className="text-[var(--color-muted)]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
                {t.recognition.highlights}
              </p>
            </div>

            <div className="space-y-3">
              {item.highlights.map((highlight) => (
                <div key={highlight} className="flex items-center gap-3 text-sm text-[var(--color-secondary)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
                  {highlight}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <motion.a
            href={item.certificateFile}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-violet-600 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-violet-500/25"
          >
            <FileText size={15} />
            {t.recognition.viewCertificate}
          </motion.a>

          <motion.a
            href={item.certificateFile}
            download
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-xs font-semibold text-[var(--color-secondary)] transition-colors duration-300 hover:border-violet-500/50 hover:text-[var(--color-primary)]"
          >
            <Download size={15} />
            {t.recognition.download}
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}

function Recognition() {
  const { t, language } = useSite();

  return (
    <section
      id="recognition"
      className="theme-background theme-primary relative overflow-hidden border-t border-[var(--color-border)] py-24 sm:py-28 lg:py-32"
    >
      <SectionBackground variant="grid" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"
        >
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-violet-500">
              <span className="h-px w-8 bg-gradient-to-r from-violet-500 to-cyan-400" />
              {t.recognition.eyebrow}
            </p>
          </div>

          <div>
            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-[var(--color-primary)] sm:text-5xl lg:text-6xl">
              {t.recognition.titleFirst}
              <br />
              <span className="text-[var(--color-muted)]">
                {t.recognition.titleSecond}
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-secondary)] sm:text-lg">
              {t.recognition.description}
            </p>
          </div>
        </motion.div>

        <div className="relative mt-16">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute bottom-8 left-[15px] top-8 w-px origin-top bg-gradient-to-b from-violet-500/70 via-cyan-500/40 to-transparent"
          />

          <div className="space-y-10">
            {recognitions.map((item, index) => (
              <div key={item.id} className="relative pl-12 sm:pl-16">
                <div className="absolute left-0 top-8 flex h-8 w-8 items-center justify-center rounded-full border border-violet-500/40 bg-[var(--color-background)]">
                  <span className="absolute h-8 w-8 animate-pulse-ring rounded-full bg-violet-500/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
                </div>

                <RecognitionCard item={item} index={index} t={t} language={language} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Recognition;