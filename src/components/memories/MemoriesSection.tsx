import { motion } from "framer-motion";
import { useMemo } from "react";
import config from "@/config";
import type { Memory } from "@/config";
import Polaroid from "./Polaroid";

/* ------------------------------------------------------------------ */
/*  Butterfly                                                          */
/* ------------------------------------------------------------------ */

function Butterfly({
  index,
  path,
  duration,
}: {
  index: number;
  path: string;
  duration: number;
}) {
  const palettes = [
    { body: "#e8a0b4", wing: "#f7d4dd" },
    { body: "#a9c7e8", wing: "#d6e7f7" },
    { body: "#d3b8e6", wing: "#ecdcf7" },
    { body: "#e8cf9a", wing: "#f7ebcf" },
    { body: "#a9d8b8", wing: "#d9f0e1" },
  ];
  const p = palettes[index % palettes.length];

  return (
    <div
      className="pointer-events-none absolute left-0 top-0 will-change-transform"
      style={{
        offsetPath: path,
        offsetRotate: "0deg",
        animation: `butterfly-flight ${duration}s linear infinite`,
        animationDelay: `${index * 1.7}s`,
      }}
    >
      <motion.div
        className="relative h-[26px] w-[30px]"
        animate={{ rotate: [-5, 6, -5] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* body */}
        <span className="absolute left-1/2 top-[8px] h-[12px] w-[3px] -translate-x-1/2 rounded-full bg-[#4a3d31]/70" />
        {/* antennae */}
        <span className="absolute left-[42%] top-[3px] h-[6px] w-px -rotate-[28deg] bg-[#4a3d31]/50" />
        <span className="absolute left-[56%] top-[3px] h-[6px] w-px rotate-[28deg] bg-[#4a3d31]/50" />
        {/* wings */}
        <span
          className="absolute left-1/2 top-[6px] origin-right"
          style={{
            width: 12,
            height: 14,
            background: `linear-gradient(140deg, ${p.wing}, ${p.body})`,
            borderRadius: "70% 30% 60% 40% / 60% 60% 40% 40%",
            animation: "wing-flap 0.22s ease-in-out infinite",
            transform: "translateX(-100%)",
          }}
        />
        <span
          className="absolute left-1/2 top-[6px] origin-left"
          style={{
            width: 12,
            height: 14,
            background: `linear-gradient(220deg, ${p.wing}, ${p.body})`,
            borderRadius: "30% 70% 40% 60% / 60% 60% 40% 40%",
            animation: "wing-flap 0.22s ease-in-out infinite reverse",
          }}
        />
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export default function MemoriesSection({
  onOpen,
}: {
  onOpen: (m: Memory) => void;
}) {
  const butterflies = useMemo(
    () =>
      Array.from({ length: 5 }).map((_, i) => ({
        index: i,
        duration: 22 + i * 6,
        path:
          i % 2 === 0
            ? "M -40 120 C 120 20, 220 220, 380 120 C 540 20, 640 220, 800 120"
            : "M 820 60 C 660 180, 540 -20, 380 80 C 220 180, 120 -20, -40 80",
      })),
    [],
  );

  return (
    <section className="relative w-full overflow-hidden bg-[#e6e0d6] py-16 sm:py-24">
      {/* graph paper */}
      <div className="paper-graph absolute inset-0" />
      <div className="paper-fiber pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-multiply" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(255,246,232,0.6),transparent_65%)]" />

      {/* butterflies */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {butterflies.map((b) => (
          <Butterfly key={b.index} {...b} />
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-[1080px] px-5 sm:px-8">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="mb-10 text-center sm:mb-14"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#a08a68]">
            The Archive
          </span>
          <h2 className="mt-3 font-display text-[34px] font-bold leading-tight text-[#2f2822] sm:text-[52px]">
            Twelve Little Moments
          </h2>
          <p className="mx-auto mt-3 max-w-[420px] font-serif text-[15px] italic text-[#7a6c58] sm:text-[17px]">
            Tap any photo to open it. Every frame is a reason I keep you.
          </p>
        </motion.div>

        {/* collage grid — 1 / 2 / 3 columns, no horizontal overflow */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {config.memories.map((m, i) => (
            <Polaroid key={m.id} memory={m} index={i} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
