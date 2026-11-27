import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, Users, X } from "lucide-react";
import SectionBackground from "../components/SectionBackground";
import { useSite } from "../context/SiteContext";
import { projects } from "../data/projects";

const filterKeys = ["all", "web", "data", "desktop", "mobile", "creative"];

function handleSpotlight(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--mx",
    `${((event.clientX - rect.left) / rect.width) * 100}%`
  );
  event.currentTarget.style.setProperty(
    "--my",
    `${((event.clientY - rect.top) / rect.height) * 100}%`
  );
}

function ProjectMedia({ project, featured = false }) {
  if (project.image) {
    return (
      <div
        className={`absolute inset-0 bg-cover bg-center ${
          featured ? "" : "transition-transform duration-700 group-hover:scale-105"
        }`}
        style={{ backgroundImage: `url(${project.image})` }}
      />
    );
  }

  const Icon = project.icon;

  return (
    <div className="absolute inset-0 bg-[#0d0d15]">
      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={featured ? {} : { y: [0, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className={`rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm ${project.accent}`}
        >
          <Icon size={featured ? 64 : 44} strokeWidth={1.3} />
        </motion.div>
      </div>
    </div>
  );
}

function ProjectCard({ project, number, onOpen, viewLabel }) {
  return (
    <motion.article
      layout
      onMouseMove={handleSpotlight}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="spotlight-card group relative min-h-[380px] overflow-hidden rounded-2xl border border-zinc-800 bg-[#111118]"
    >
      <ProjectMedia project={project} />

      <div className="absolute inset-0 bg-gradient-to-t from-[#08080c] via-[#0A0A0F]/75 to-[#0A0A0F]/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-violet-950/10 to-cyan-950/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10 flex min-h-[380px] flex-col justify-between p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <span className="font-heading text-sm font-medium text-zinc-400">
            {number}
          </span>

          <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.15em] text-zinc-300 backdrop-blur-md">
            {project.category}
          </span>
        </div>

        <div>
          <h3 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {project.title}
          </h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-white/10 bg-black/25 px-2.5 py-1 text-[10px] text-zinc-300 backdrop-blur-md"
              >
                {technology}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="group/button inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-violet-400/50 hover:bg-violet-500/20"
            >
              {viewLabel}
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function FeaturedProject({ project, number, onClose, t, language }) {
  return (
    <motion.article
      layout
      className="relative min-h-[600px] overflow-hidden rounded-3xl border border-zinc-700 bg-[#111118]"
    >
      <ProjectMedia project={project} featured />

      <div className="absolute inset-0 bg-gradient-to-r from-[#08080c] via-[#08080c]/90 to-[#08080c]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080c] via-transparent to-transparent" />

      <div className="relative z-10 flex min-h-[600px] flex-col p-6 sm:p-8 lg:p-12">
        <div className="flex items-center justify-between">
          <span className="font-heading text-sm font-medium text-zinc-500">
            PROJECT / {number}
          </span>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-black/30 px-4 py-2 text-xs font-medium text-zinc-300 backdrop-blur-md transition-all duration-300 hover:border-zinc-500 hover:text-white"
          >
            <X size={14} />
            {t.projects.closeDetails}
          </button>
        </div>

        <div className="my-auto max-w-3xl py-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-violet-400"
          >
            {project.category}
          </motion.p>

          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {project.title}
          </motion.h3>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-7 flex flex-wrap gap-2"
          >
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs font-medium text-zinc-300 backdrop-blur-md"
              >
                {technology}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38 }}
          >
            <p className="mt-8 max-w-2xl text-sm leading-7 text-zinc-300 sm:text-base">
              {project.description[language]}
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400">
              {project.detail[language]}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-10 grid gap-6 border-t border-white/10 pt-7 sm:grid-cols-2"
          >
            <div>
              <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                <Users size={14} />
                {t.projects.users}
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {project.users[language].map((user) => (
                  <span key={user} className="text-sm text-zinc-300">
                    {user}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                <Code2 size={14} />
                {t.projects.features}
              </div>

              <p className="text-sm text-zinc-300">
                {project.features[language]}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

function Projects() {
  const { t, language } = useSite();
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = useMemo(
    () =>
      activeFilter === "all"
        ? projects
        : projects.filter((project) => project.filter === activeFilter),
    [activeFilter]
  );

  const counts = useMemo(() => {
    const result = { all: projects.length };
    projects.forEach((project) => {
      result[project.filter] = (result[project.filter] || 0) + 1;
    });
    return result;
  }, []);

  const numberOf = (project) =>
    String(projects.indexOf(project) + 1).padStart(2, "0");

  const handleFilter = (key) => {
    setActiveFilter(key);
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
      className="theme-background theme-primary relative border-t border-[var(--color-border)] py-24 sm:py-28 lg:py-32"
    >
      <SectionBackground variant="grid" />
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
              {t.projects.eyebrow}
            </p>
          </div>

          <div>
            <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-[var(--color-primary)] sm:text-5xl lg:text-6xl">
              {t.projects.titleFirst}
              <br />
              <span className="text-[var(--color-muted)]">
                {t.projects.titleSecond}
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-secondary)] sm:text-lg">
              {t.projects.description}
            </p>
          </div>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-12 flex flex-wrap gap-2"
        >
          {filterKeys.map((key) => {
            const isActive = activeFilter === key;

            return (
              <button
                key={key}
                type="button"
                onClick={() => handleFilter(key)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-300 ${
                  isActive
                    ? "text-white"
                    : "text-[var(--color-secondary)] hover:text-[var(--color-primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500 to-violet-600 shadow-lg shadow-violet-500/25"
                  />
                )}
                <span className="relative z-10">
                  {t.projects.filters[key]}
                  <span
                    className={`ml-1.5 ${
                      isActive ? "text-white/70" : "text-[var(--color-muted)]"
                    }`}
                  >
                    {counts[key] || 0}
                  </span>
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Projects */}
        <div className="mt-10">
          <AnimatePresence mode="popLayout">
            {selectedProject ? (
              <motion.div
                key={selectedProject.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
              >
                <FeaturedProject
                  project={selectedProject}
                  number={numberOf(selectedProject)}
                  onClose={() => setSelectedProject(null)}
                  t={t}
                  language={language}
                />
              </motion.div>
            ) : (
              <motion.div
                layout
                className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 25, scale: 0.96 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.5,
                        delay: Math.min(index * 0.06, 0.4),
                      }}
                    >
                      <ProjectCard
                        project={project}
                        number={numberOf(project)}
                        onOpen={setSelectedProject}
                        viewLabel={t.projects.viewDetails}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Project Count */}
        {!selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex flex-col gap-2 border-t border-[var(--color-border)] pt-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
              {String(filteredProjects.length).padStart(2, "0")}{" "}
              {t.projects.selected}
            </span>

            <span className="text-xs text-[var(--color-muted)]">
              {t.projects.explore}
            </span>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default Projects;