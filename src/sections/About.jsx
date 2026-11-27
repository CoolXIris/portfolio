import { motion } from "framer-motion";
import { Code2, Database, Palette } from "lucide-react";
import SectionBackground from "../components/SectionBackground";
import TiltCard from "../components/TiltCard";
import { useSite } from "../context/SiteContext";

const capabilities = [
  {
    number: "01",
    icon: Code2,
    title: { en: "Technology", id: "Teknologi" },
    description: {
      en: "Web development, information systems, and practical IT solutions.",
      id: "Pengembangan web, sistem informasi, dan solusi IT yang praktis.",
    },
    skills: "Web Development · IT",
  },
  {
    number: "02",
    icon: Database,
    title: { en: "Data", id: "Data" },
    description: {
      en: "Working with Python, data analysis, and machine learning fundamentals.",
      id: "Bekerja dengan Python, analisis data, dan dasar machine learning.",
    },
    skills: "Python · Data Analysis",
  },
  {
    number: "03",
    icon: Palette,
    title: { en: "Creative", id: "Kreatif" },
    description: {
      en: "Visual design, digital content, and creative communication.",
      id: "Desain visual, konten digital, dan komunikasi kreatif.",
    },
    skills: "Graphic Design · Digital Content",
  },
];

function About() {
  const { t, language } = useSite();

  return (
    <section
      id="about"
      className="theme-background theme-primary relative border-t border-[var(--color-border)] py-24 sm:py-28 lg:py-32"
    >
      <SectionBackground variant="soft" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading */}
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
              {t.about.eyebrow}
            </p>
          </div>

          <div>
            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-[var(--color-primary)] sm:text-5xl lg:text-6xl">
              {t.about.titleFirst}
              <br />
              <span className="text-[var(--color-muted)]">
                {t.about.titleSecond}
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--color-secondary)] sm:text-lg">
              {t.about.paragraphFirst}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-muted)]">
              {t.about.paragraphSecond}
            </p>
          </div>
        </motion.div>

        {/* Capability Cards */}
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <TiltCard className="group relative h-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-300 hover:border-violet-500/40">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-sm font-medium text-[var(--color-muted)]">
                        {item.number}
                      </span>

                      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-2.5 text-[var(--color-secondary)] transition-all duration-300 group-hover:scale-110 group-hover:border-violet-500/30 group-hover:text-violet-400">
                        <Icon size={19} strokeWidth={1.7} />
                      </div>
                    </div>

                    <div className="mt-10">
                      <h3 className="font-heading text-xl font-semibold text-[var(--color-primary)]">
                        {item.title[language]}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
                        {item.description[language]}
                      </p>

                      <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--color-muted)]">
                          {item.skills}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-violet-600/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;