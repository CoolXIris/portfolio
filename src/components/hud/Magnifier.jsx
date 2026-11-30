import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

function Magnifier({ src, alt, origin, title, closeLabel, onClose }) {
  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y)
  );

  const clipAt = `at ${origin.x}px ${origin.y}px`;

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[90] bg-black/90"
      onClick={onClose}
    >
      <motion.div
        initial={{ clipPath: `circle(0px ${clipAt})` }}
        animate={{ clipPath: `circle(${radius}px ${clipAt})` }}
        exit={{ clipPath: `circle(0px ${clipAt})` }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        className="absolute inset-0 flex items-center justify-center p-4 sm:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative w-full max-w-5xl">
          {/* Rotating reticle */}
          <div className="animate-spin-slow pointer-events-none absolute -inset-8 hidden rounded-full border border-dashed border-violet-500/25 sm:block" />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.45 }}
            className="holo-frame group relative overflow-hidden rounded-2xl border border-violet-500/40 bg-[#0a0a12] shadow-[0_0_80px_rgba(124,58,237,0.35)]"
          >
            <span className="holo-corner left-2 top-2 border-l-2 border-t-2" />
            <span className="holo-corner right-2 top-2 border-r-2 border-t-2" />
            <span className="holo-corner bottom-2 left-2 border-b-2 border-l-2" />
            <span className="holo-corner bottom-2 right-2 border-b-2 border-r-2" />

            <img
              src={src}
              alt={alt}
              style={{ transform: "translateZ(0)" }}
              className="max-h-[74vh] w-full object-contain"
            />

            {/* Scan sweep */}
            <motion.div
              initial={{ top: "-8%" }}
              animate={{ top: "108%" }}
              transition={{ delay: 0.35, duration: 1.1, ease: "easeInOut" }}
              className="pointer-events-none absolute left-0 right-0 h-10 bg-gradient-to-b from-transparent via-cyan-400/25 to-transparent"
            />

            {/* Caption bar */}
            <div className="flex items-center justify-between gap-4 border-t border-violet-500/25 bg-[#0d0d16]/90 px-4 py-3">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300">
                <ZoomIn size={13} />
                MAGNIFIED // {title}
              </p>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full border border-violet-500/40 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-200 transition-colors hover:bg-violet-500/25"
              >
                <X size={13} />
                {closeLabel}
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default Magnifier;