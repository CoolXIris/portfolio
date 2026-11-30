import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Users, X, ImageOff } from "lucide-react";
import CircuitBackground from "./CircuitBackground";
import Magnifier from "./Magnifier";

const LAYOUTS = {
  1: [{ left: 12, top: 16, width: 76, rotate: 0 }],
  2: [
    { left: 2, top: 6, width: 58, rotate: -1.5 },
    { left: 40, top: 46, width: 58, rotate: 1.5 },
  ],
  3: [
    { left: 22, top: 0, width: 54, rotate: 1 },
    { left: 0, top: 31, width: 50, rotate: -1.5 },
    { left: 26, top: 60, width: 54, rotate: 0.5 },
  ],
  4: [
    { left: 0, top: 2, width: 48, rotate: -1 },
    { left: 50, top: 10, width: 48, rotate: 1 },
    { left: 4, top: 48, width: 48, rotate: 1 },
    { left: 52, top: 56, width: 46, rotate: -1 },
  ],
  5: [
    { left: 0, top: 0, width: 44, rotate: -1 },
    { left: 52, top: 4, width: 46, rotate: 1 },
    { left: 26, top: 32, width: 48, rotate: 0 },
    { left: 0, top: 64, width: 44, rotate: 1 },
    { left: 52, top: 66, width: 46, rotate: -1 },
  ],
};

function HoloFrame({ src, alt, index, onMagnify }) {
  const clicks = useRef({ count: 0, timer: null });

  const handleClick = (event) => {
    const state = clicks.current;
    state.count += 1;
    clearTimeout(state.timer);

    if (state.count >= 3) {
      state.count = 0;
      onMagnify(src, event.clientX, event.clientY);
      return;
    }

    state.timer = setTimeout(() => {
      state.count = 0;
    }, 700);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      onClick={handleClick}
      className="holo-frame group relative cursor-zoom-in select-none overflow-hidden rounded-xl border border-violet-500/30 bg-[#0d0d16]"
    >
      <span className="holo-corner left-1.5 top-1.5 border-l-2 border-t-2" />
      <span className="holo-corner right-1.5 top-1.5 border-r-2 border-t-2" />
      <span className="holo-corner bottom-1.5 left-1.5 border-b-2 border-l-2" />
      <span className="holo-corner bottom-1.5 right-1.5 border-b-2 border-r-2" />

      <img
        src={src}
        alt={alt}
        draggable={false}
        style={{ transform: "translateZ(0)" }}
        className="aspect-[16/10] w-full select-none object-cover"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-violet-600/10 via-transparent to-cyan-400/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <span className="absolute left-2.5 top-2.5 rounded border border-violet-500/30 bg-black/50 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.2em] text-violet-300 backdrop-blur-sm">
        0{index + 1}
      </span>
    </motion.div>
  );
}

function Connectors({ slots }) {
  const taps = slots.map((slot) => ({
    x: slot.left + slot.width,
    y: slot.top + slot.width * 0.36,
  }));
  const ys = taps.map((tap) => tap.y);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
    >
      <g
        fill="none"
        stroke="#8b5cf6"
        strokeOpacity="0.4"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      >
        {taps.map((tap, index) => (
          <path
            key={index}
            d={`M ${tap.x} ${tap.y} H 96`}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path
          d={`M 96 ${minY} V ${maxY}`}
          vectorEffect="non-scaling-stroke"
          className="animate-dash-flow"
        />
      </g>
      <g fill="#a78bfa" fillOpacity="0.7">
        {taps.map((tap, index) => (
          <circle key={index} cx={tap.x} cy={tap.y} r="0.7" />
        ))}
        {taps.map((tap, index) => (
          <circle key={`end-${index}`} cx="96" cy={tap.y} r="0.7" />
        ))}
      </g>
    </svg>
  );
}

function ProjectDetail({ project, number, onClose, t, language }) {
  const previews = (project.previews || []).slice(0, 5);
  const slots = LAYOUTS[previews.length] || [];
  const [magnify, setMagnify] = useState(null);
  const Icon = project.icon;

  const handleMagnify = (src, x, y) => setMagnify({ src, x, y });

  return (
    <motion.article
      layout
      className="relative overflow-hidden rounded-3xl border border-violet-500/30 bg-[#0a0a12] shadow-[0_0_60px_rgba(124,58,237,0.18)]"
    >
      <CircuitBackground />

      {/* Scanline sweep */}
      <div className="animate-scan-y pointer-events-none absolute left-0 right-0 h-16 bg-gradient-to-b from-transparent via-violet-500/10 to-transparent" />

      {/* Top HUD bar */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-violet-500/20 px-5 py-4 sm:px-8">
        <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-violet-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute h-2 w-2 animate-pulse-ring rounded-full bg-violet-400" />
            <span className="h-2 w-2 rounded-full bg-violet-400" />
          </span>
          PROJECT / {number} // {project.id.toUpperCase()}
        </p>

        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-[10px] tracking-[0.2em] text-zinc-500 sm:block">
            PREV {previews.length}/5
          </span>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-xs font-medium text-violet-200 backdrop-blur-md transition-all duration-300 hover:bg-violet-500/25 hover:text-white"
          >
            <X size={14} />
            {t.projects.closeDetails}
          </button>
        </div>
      </div>

      <div className="relative z-10 grid gap-10 p-5 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
        {/* Floating previews canvas */}
        <div>
          {previews.length > 0 ? (
            <>
              {/* Desktop: staggered floating holograms */}
              <div className="relative hidden h-[560px] lg:block">
                <Connectors slots={slots} />

                {previews.map((src, index) => {
                  const slot = slots[index];

                  return (
                    <motion.div
                      key={src}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + index * 0.12, duration: 0.5 }}
                      className="absolute"
                      whileHover={{ zIndex: 40 }}
                      style={{
                        left: `${slot.left}%`,
                        top: `${slot.top}%`,
                        width: `${slot.width}%`,
                        rotate: slot.rotate,
                        zIndex: index + 1,
                      }}
                    >
                      <motion.div
                        animate={{ y: [0, -7, 0] }}
                        transition={{
                          duration: 4 + index * 0.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.4,
                        }}
                      >
                        <HoloFrame
                          src={src}
                          alt={`${project.title} preview ${index + 1}`}
                          index={index}
                          onMagnify={handleMagnify}
                        />
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile / tablet: snap-scroll row */}
              <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:hidden">
                {previews.map((src, index) => (
                  <div
                    key={src}
                    className="w-[78%] shrink-0 snap-center sm:w-[46%]"
                  >
                    <HoloFrame
                      src={src}
                      alt={`${project.title} preview ${index + 1}`}
                      index={index}
                      onMagnify={handleMagnify}
                    />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex h-64 flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-violet-500/30 bg-violet-500/5 lg:h-[560px]">
              <div className="rounded-2xl border border-violet-500/30 bg-violet-500/10 p-5 text-violet-300">
                <Icon size={40} strokeWidth={1.3} />
              </div>
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                <ImageOff size={13} />
                {t.projects.noPreviews}
              </p>
            </div>
          )}

          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
            {t.projects.magnifyHint}
          </p>
        </div>

        {/* Info panel */}
        <div className="border-t border-violet-500/20 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-violet-400"
          >
            {project.category}
          </motion.p>

          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {project.title}
          </motion.h3>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-5 flex flex-wrap gap-2"
          >
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 font-mono text-[10px] text-violet-200"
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
            <p className="mt-6 text-sm leading-7 text-zinc-300">
              {project.description[language]}
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-500">
              {project.detail[language]}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-8 grid gap-6 border-t border-violet-500/20 pt-6 sm:grid-cols-2"
          >
            <div>
              <div className="mb-3 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                <Users size={13} />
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
              <div className="mb-3 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                <Code2 size={13} />
                {t.projects.features}
              </div>
              <p className="text-sm text-zinc-300">
                {project.features[language]}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {magnify && (
          <Magnifier
            src={magnify.src}
            alt={project.title}
            origin={{ x: magnify.x, y: magnify.y }}
            title={project.title}
            closeLabel={t.projects.closeDetails}
            onClose={() => setMagnify(null)}
          />
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export default ProjectDetail;