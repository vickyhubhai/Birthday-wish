import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import config from "@/config";
import type { Memory } from "@/config";
import Starfield from "./Starfield";

/**
 * Dark-framed memory cards drifting with subtle parallax.
 */
function DriftingCard({
  memory,
  index,
  onOpen,
}: {
  memory: Memory;
  index: number;
  onOpen: (m: Memory) => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ x: px * 10, y: py * -8 });
    };
    const onLeave = () => setTilt({ x: 0, y: 0 });
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const depth = (index % 3) * 6 + 4;
  const delay = (index % 6) * 0.8;

  return (
    <motion.div
      ref={ref}
      className="pointer-events-auto"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: (index % 4) * 0.1 }}
    >
      <motion.button
        type="button"
        onClick={() => onOpen(memory)}
        className="group relative block w-full text-left"
        animate={{
          y: [0, -14 - depth, 0, 12, 0],
          x: [0, depth * 0.4, 0, -depth * 0.3, 0],
          rotate: [0, 0.6, -0.4, 0.5, 0],
        }}
        transition={{
          duration: 16 + index * 1.4,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
        style={{ rotateX: tilt.y, rotateY: tilt.x }}
      >
        <div className="relative overflow-hidden rounded-[3px] border border-white/10 bg-[#0b0d12] p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.65)] transition-colors duration-300 group-hover:border-amber-300/25">
          <div className="relative aspect-square overflow-hidden bg-[#12151c]">
            <img
              src={memory.imageUrl}
              alt={memory.title}
              loading="lazy"
              className="h-full w-full object-cover opacity-85 transition-transform duration-[1200ms] group-hover:scale-110"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <span className="absolute inset-0 flex items-center justify-center text-3xl opacity-25">
              {memory.emoji}
            </span>
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(4,5,8,0.72))]" />
          </div>
          <div className="px-1.5 pb-1 pt-2 text-center">
            <p className="truncate text-[10px] font-medium tracking-[0.14em] text-amber-100/60 uppercase">
              {memory.title}
            </p>
            <p className="mt-0.5 truncate text-[9px] text-white/25">
              {memory.date}
            </p>
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}

export default function UniverseSection({
  onOpen,
}: {
  onOpen: (m: Memory) => void;
}) {
  const featured = config.memories.slice(0, 9);

  return (
    <section className="relative w-full overflow-hidden bg-[#040508] py-16 sm:py-24">
      <Starfield />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_50%,rgba(50,80,150,0.16),transparent_70%)]" />

      <div className="relative mx-auto w-full max-w-[1080px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9 }}
          className="mb-12 text-center sm:mb-16"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-amber-200/50">
            Constellation of Us
          </span>
          <h2 className="mt-3 font-display text-[32px] font-bold leading-tight text-amber-50/90 sm:text-[50px]">
            Every Light Is a Memory
          </h2>
          <p className="mx-auto mt-3 max-w-[400px] font-serif text-[15px] italic text-white/35 sm:text-[17px]">
            Nine stars, still burning. Tap one to see it up close.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
          {featured.map((m, i) => (
            <DriftingCard key={m.id} memory={m} index={i} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
