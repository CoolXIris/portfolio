import { motion } from "framer-motion";
import { Building2, Monitor, Users } from "lucide-react";
import SectionBackground from "../components/SectionBackground";
import { useSite } from "../context/SiteContext";

const experiences = [
  {
    number: "01",
    period: { en: "Professional Experience", id: "Pengalaman Profesional" },
    role: "IT Support",
    organization: "SMK Negeri 1 Palembang",
    icon: Monitor,
    description: {
      en: "Contributed to technical and operational activities related to school information systems, server operations, and digital infrastructure.",
      id: "Berkontribusi pada kegiatan teknis dan operasional terkait sistem informasi sekolah, operasional server, dan infrastruktur digital.",
    },
    tags: ["Troubleshooting", "Server", "Technical Operations"],
  },
  {
    number: "02",
    period: { en: "Internship", id: "Magang" },
    role: { en: "Assistant Computer Analyst (PR Staff)", id: "Asisten Pranata Komputer (Staff Humas)" },
    organization: "Balai Teknik Perkeretaapian Kelas II Palembang",
    icon: Building2,
    description: {
      en: "Supported public relations activities through digital content production, visual communication, and creative projects for institutional communication.",
      id: "Mendukung kegiatan hubungan masyarakat melalui produksi konten digital, komunikasi visual, dan proyek kreatif untuk komunikasi institusi.",
    },
    tags: ["Digital Content", "Graphic Design", "2D Animation"],
  },
  {
    number: "03",
    period: { en: "Project Experience", id: "Pengalaman Proyek" },
    role: { en: "Project & Team Experience", id: "Pengalaman Proyek & Tim" },
    organization: { en: "Academic & Digital Projects", id: "Proyek Akademik & Digital" },
    icon: Users,
    description: {
      en: "Worked on academic and digital projects involving system development, data analysis, project coordination, and collaboration across different roles.",
      id: "Mengerjakan proyek akademik dan digital yang melibatkan pengembangan sistem, analisis data, koordinasi proyek, dan kolaborasi lintas peran.",
    },
    tags: ["Project Management", "Collaboration", "Problem Solving"],
  },
];

const pick = (value, language) =>
  typeof value === "string" ? value : value[language];

function Experience() {
  const { t, language } = useSite();

  return (
    <section
      id="experience"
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
          className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"
        >
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-violet-500">
              <span className="h-px w-8 bg-gradient-to-r from-violet-500 to-cyan-400" />
              {t.experience.eyebrow}
            </p>
          </div>

          <div>
            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-[var(--color-primary)] sm:text-5xl lg:text-6xl">
              {t.experience.titleFirst}
              <br />
              <span className="text-[var(--color-muted)]">
                {t.experience.titleSecond}
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-secondary)] sm:text-lg">
              {t.experience.description}
            </p>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-16">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-gradient-to-b from-violet-500/60 via-[var(--color-border)] to-transparent md:left-[119px]"
          />

          <div className="space-y-10">
            {experiences.map((experience, index) => {
              const Icon = experience.icon;

              return (
                <motion.article
                  key={experience.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative grid gap-6 md:grid-cols-[120px_1fr]"
                >
                  <div className="hidden pt-2 md:block">
                    <p className="font-heading text-sm font-medium text-[var(--color-muted)]">
                      {experience.number}
                    </p>
                    <p className="mt-2 text-[10px] uppercase leading-5 tracking-[0.15em] text-[var(--color-muted)]">
                      {pick(experience.period, language)}
                    </p>
                  </div>

                  {/* Timeline Dot */}
                  <div className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-violet-500/30 bg-[var(--color-background)] md:left-[108px]">
                    <span className="absolute h-6 w-6 animate-pulse-ring rounded-full bg-violet-500/30" />
                    <span className="h-2 w-2 rounded-full bg-violet-400" />
                  </div>

                  <div className="ml-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 md:ml-0 md:p-7">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-2.5 text-[var(--color-secondary)]">
                        <Icon size={18} strokeWidth={1.7} />
                      </div>
                      <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--color-muted)] md:hidden">
                        {pick(experience.period, language)}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl font-semibold tracking-tight text-[var(--color-primary)]">
                      {pick(experience.role, language)}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-violet-500">
                      {pick(experience.organization, language)}
                    </p>

                    <p className="mt-6 max-w-3xl text-sm leading-7 text-[var(--color-muted)]">
                      {pick(experience.description, language)}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {experience.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--color-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;