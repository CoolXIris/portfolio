import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function CursorGlow() {
  const [enabled] = useState(
    () => window.matchMedia("(pointer: fine)").matches
  );
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const springX = useSpring(x, { stiffness: 100, damping: 25 });
  const springY = useSpring(y, { stiffness: 100, damping: 25 });

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event) => {
      x.set(event.clientX - 260);
      y.set(event.clientY - 260);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[520px] w-[520px] rounded-full"
    >
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.07),rgba(6,182,212,0.03)_45%,transparent_70%)]" />
    </motion.div>
  );
}

export default CursorGlow;