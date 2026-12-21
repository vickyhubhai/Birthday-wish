import { motion } from "framer-motion";
import config from "@/config";

const FILM_FRAMES = 7;

/**
 * Curved B&W photo filmstrip: continuous stream of square monochrome
 * frames gliding along a loop-de-loop path with smooth tangent rotation.
 */
function Filmstrip() {
  return (
    <div
      className="relative w-full overflow-hidden py-10"
      style={{ maskImage: "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)" }}
    >
      <div className="filmstrip-path relative h-[230px] w-full sm:h-[260px]">
        <div className="film-travel absolute left-0 top-0 will-change-[offset-distance]">
          {Array.from({ length: FILM_FRAMES }).map((_, i) => (
            <div
              key={i}
              className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2"
              style={{ offsetDistance: `${(i * 100) / FILM_FRAMES}%` }}
            >
              <div className="relative h-[92px] w-[92px] rounded-[3px] border-[6px] border-[#15120f] bg-[#15120f] shadow-[0_10px_26px_rgba(0,0,0,0.5)] sm:h-[112px] sm:w-[112px]">
                <div className="h-full w-full overflow-hidden rounded-[1px] bg-[#2a2622]">
                  <img
                    src={config.memories[i % config.memories.length].imageUrl}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 grayscale transition-transform duration-[1200ms] hover:scale-110"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-[22px] opacity-25">
                    {config.memories[i % config.memories.length].emoji}
                  </span>
                </div>
                {/* sprocket holes */}
                <span className="absolute -left-[9px] top-2 h-[6px] w-[3px] rounded-[1px] bg-[#e6e0d6]/35" />
                <span className="absolute -left-[9px] top-1/2 h-[6px] w-[3px] -translate-y-1/2 rounded-[1px] bg-[#e6e0d6]/35" />
                <span className="absolute -left-[9px] bottom-2 h-[6px] w-[3px] rounded-[1px] bg-[#e6e0d6]/35" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GreetingSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f9f9f7] text-[#26221e]">
      {/* paper texture */}
      <div className="paper-fiber pointer-events-none absolute inset-0 opacity-[0.28] mix-blend-multiply" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(233,169,78,0.10),transparent_60%)]" />

      <div className="relative mx-auto w-full max-w-[760px] px-5 py-16 sm:px-8 sm:py-24">
        {/* date badge */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d8cdb8] bg-white/70 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8a6b3f] shadow-[0_2px_10px_rgba(90,70,40,0.08)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d9822b]" />
            {config.birthdayHighlightDate}
          </span>
        </motion.div>

        {/* headline */}
        <div className="mt-10 text-center sm:mt-14">
          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[42px] font-bold leading-[0.95] tracking-[-0.02em] text-[#26221e] sm:text-[76px]"
          >
            Happy Birthday
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[52px] font-bold leading-[0.95] tracking-[-0.02em] sm:text-[96px]"
          >
            <span className="text-amber-gradient">{config.recipientName}</span>
          </motion.h2>
        </div>

        {/* rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="mx-auto mt-8 h-px w-40 bg-gradient-to-r from-transparent via-[#d8cdb8] to-transparent"
        />

        {/* message */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mx-auto mt-9 max-w-[560px] text-center font-serif text-[17px] leading-[1.85] text-[#4a423a] sm:text-[19px]"
        >
          {config.greetingMessage}
        </motion.p>

        {/* signature */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-8 text-center font-hand text-[22px] text-[#b06a3c]"
        >
          — {config.contactName}
        </motion.p>
      </div>

      {/* filmstrip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1 }}
      >
        <Filmstrip />
      </motion.div>

      {/* MADE FOR YOU */}
      <div className="pointer-events-none absolute right-4 top-4 sm:right-8 sm:top-8">
        <span className="font-hand text-[13px] tracking-[0.28em] text-[#a89a84] uppercase">
          Made for you
        </span>
      </div>
    </section>
  );
}
