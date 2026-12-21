import { motion } from "framer-motion";
import { useState } from "react";
import type { Memory } from "@/config";

export default function Polaroid({
  memory,
  index,
  onOpen,
}: {
  memory: Memory;
  index: number;
  onOpen: (m: Memory) => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [broken, setBroken] = useState(false);
  // deterministic varied tilt between -6deg and +6deg
  const tilt = ((index * 37) % 13) - 6;

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(memory)}
      initial={{ opacity: 0, y: 34, rotate: tilt * 1.6 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ rotate: 0, y: -12, scale: 1.045, zIndex: 20 }}
      whileTap={{ rotate: 0, scale: 0.97 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: (index % 6) * 0.06,
      }}
      className="group relative block w-full text-left"
      style={{ zIndex: 10 + (index % 3) }}
      aria-label={`Open ${memory.title}`}
    >
      <div className="relative rounded-[4px] bg-[#fbfaf7] p-2.5 pb-3 shadow-[0_8px_22px_rgba(70,55,40,0.16),0_2px_6px_rgba(70,55,40,0.1)] transition-shadow duration-300 group-hover:shadow-[0_22px_44px_rgba(70,55,40,0.28)] sm:p-3 sm:pb-4">
        {/* photo */}
        <div className="relative aspect-square w-full overflow-hidden bg-[#ded5c7]">
          {!broken && (
            <img
              src={memory.imageUrl}
              alt={memory.title}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              onError={() => setBroken(true)}
              className={`h-full w-full object-cover transition-all duration-[900ms] group-hover:scale-[1.07] ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
          {/* fallback styling always present */}
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-[linear-gradient(145deg,#e7dfd1,#d3c7b4)] transition-opacity duration-500 ${
              broken || !loaded ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="text-[28px] opacity-60">{memory.emoji}</span>
            <span className="px-2 text-center text-[9px] font-medium uppercase tracking-[0.18em] text-[#8a7a63]">
              {memory.title}
            </span>
          </div>
          {/* photo sheen */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.28),transparent_38%,transparent_62%,rgba(255,255,255,0.14))] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {/* date stamp */}
          <span className="absolute bottom-1.5 right-2 rounded-[2px] bg-[#f4a3a8]/85 px-1.5 py-[1px] font-hand text-[10px] font-semibold tracking-wide text-[#8c3038] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {memory.date}
          </span>
        </div>

        {/* caption */}
        <div className="mt-2.5 flex items-start gap-1.5 sm:mt-3">
          <span className="mt-[1px] text-[14px] leading-none sm:text-[15px]">
            {memory.emoji}
          </span>
          <div className="min-w-0">
            <p className="truncate font-hand text-[15px] font-semibold leading-tight text-[#4a3d31] sm:text-[17px]">
              {memory.title}
            </p>
            <p className="mt-0.5 line-clamp-2 font-hand text-[12.5px] leading-snug text-[#8a7a63] sm:text-[13.5px]">
              {memory.caption}
            </p>
          </div>
        </div>

        {/* glossy heart sticker */}
        <span className="absolute -right-1.5 -top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-[linear-gradient(140deg,#ff9fb0,#d9546b)] text-[13px] shadow-[0_3px_10px_rgba(160,50,70,0.4)] ring-2 ring-white/70 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-8deg]">
          ♥
        </span>
      </div>

      {/* tape corner */}
      <span className="pointer-events-none absolute -left-2 top-[-9px] h-4 w-12 rotate-[-24deg] bg-[rgba(240,226,190,0.7)] shadow-[0_1px_4px_rgba(120,90,50,0.18)]" />
    </motion.button>
  );
}
