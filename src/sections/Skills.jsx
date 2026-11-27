import { motion } from "framer-motion";
import { Code2, Database, Palette, BriefcaseBusiness } from "lucide-react";
import SectionBackground from "../components/SectionBackground";
import { useSite } from "../context/SiteContext";

const skillGroups = [
  {
    number: "01",
    title: { en: "Development", id: "Pengembangan" },
    icon: Code2,
    description: {
      en: "Building responsive websites, mobile apps, and practical information systems.",
      id: "Membangun website responsif, aplikasi mobile, dan sistem informasi yang praktis.",
    },
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "Laravel",
      "CodeIgniter",
      "React",
      "Kotlin",
      "Tailwind CSS",
      "MySQL",
      "Git",
    ],
  },
  {
    number: "02",
    title: { en: "Data & AI", id: "Data & AI" },
    icon: Database,
    description: {
      en: "Exploring data through analysis, processing, machine learning, and AI integration.",
      id: "Mengolah data melalui analisis, machine learning, dan integrasi AI.",
    },
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Data Analysis",
      "Machine Learning",
      "Gemini API",
    ],
  },
  {
    number: "03",
    title: { en: "Design", id: "Desain" },
    icon: Palette,
    description: {
      en: "Creating visual content and digital media with a focus on communication.",
      id: "Membuat konten visual dan media digital dengan fokus pada komunikasi.",
    },
    skills: [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "After Effects",
      "Canva",
      "Graphic Design",
      "2D Animation",
    ],
  },
  {
    number: "04",
    title: { en: "Professional", id: "Profesional" },
    icon: BriefcaseBusiness,
    description: {
      en: "Supporting projects through communication, organization, and problem solving.",
      id: "Mendukung proyek melalui komunikasi, organisasi, dan pemecahan masalah.",
    },
    skills: [
      "IT Support",
      "Customer Service",
      "Administration",
      "Microsoft Office",
      "Communication",
      "Teamwork",
      "Problem Solving",
      "Project Management",
    ],
  },
];

function Skills() {
  const { t, language } = useSite();

  return (
    <section
      id="skills"
      className="theme-background theme-primary relative border-t border-[var(--color-border)] py-24 sm:py-28 lg:py-32"
    >
      <SectionBackground variant="radial" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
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
              {t.skills.eyebrow}
            </p>
          </div>

          <div>
            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-[var(--color-primary)] sm:text-5xl lg:text-6xl">
              {t.skills.titleFirst}
              <br />
              <span className="text-[var(--color-muted)]">
                {t.skills.titleSecond}
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-secondary)] sm:text-lg">
              {t.skills.description}
            </p>
          </div>
        </motion.div>

        {/* Skill Grid */}
        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="spotlight-card group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-300 hover:border-violet-500/40 sm:p-7"
                onMouseMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty(
                    "--mx",
                    `${((event.clientX - rect.left) / rect.width) * 100}%`
                  );
                  event.currentTarget.style.setProperty(
                    "--my",
                    `${((event.clientY - rect.top) / rect.height) * 100}%`
                  );
                }}
              >
                <div className="relative z-10">
                  {/* Top */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <span className="font-heading text-sm font-medium text-[var(--color-muted)]">
                        {group.number}
                      </span>

                      <div className="h-px w-8 bg-[var(--color-border)]" />

                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-500">
                        {group.title[language]}
                      </span>
                    </div>

                    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-2.5 text-[var(--color-secondary)] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:border-violet-500/30 group-hover:text-violet-400">
                      <Icon size={19} strokeWidth={1.7} />
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-8 max-w-lg text-sm leading-6 text-[var(--color-muted)]">
                    {group.description[language]}
                  </p>

                  {/* Skills */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {group.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.35,
                          delay: 0.15 + skillIndex * 0.04,
                        }}
                        whileHover={{ y: -2 }}
                        className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-xs font-medium text-[var(--color-secondary)] transition-colors duration-300 hover:border-violet-500/40 hover:bg-violet-500/5 hover:text-violet-400"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;