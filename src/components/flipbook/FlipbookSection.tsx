import { motion } from "framer-motion";
import { useMemo } from "react";
import config from "@/config";
import Flipbook from "./Flipbook";

/** Softly blurred polaroids floating behind the book. */
function FloatingPolaroids() {
  const items = useMemo(
    () => [
      { i: 0, x: "4%", y: "12%", r: -14, s: 1 },
      { i: 3, x: "82%", y: "8%", r: 12, s: 0.92 },
      { i: 6, x: "10%", y: "68%", r: 9, s: 0.85 },
      { i: 9, x: "78%", y: "62%", r: -10, s: 1.05 },
      { i: 11, x: "46%", y: "4%", r: 16, s: 0.78 },
    ],
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((it, k) => (
        <motion.div
          key={k}
          className="absolute"
          style={{ left: it.x, top: it.y, rotate: `${it.r}deg` }}
          animate={{ y: [0, -22, 0], rotate: [`${it.r}deg`, `${it.r + 4}deg`, `${it.r}deg`] }}
          transition={{
            duration: 12 + k * 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: k * 0.6,
          }}
        >
          <div
            className="overflow-hidden rounded-[3px] bg-[#fbfaf7] p-2 shadow-2xl"
            style={{ filter: "blur(4px)", opacity: 0.42, transform: `scale(${it.s})` }}
          >
            <div className="aspect-square w-[110px] bg-[#2a2622]">
              <img
                src={config.memories[it.i].imageUrl}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover grayscale"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function FlipbookSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0b0a09] py-16 sm:py-24">
      <div className="paper-grain-dark pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_42%,rgba(180,140,80,0.13),transparent_70%)]" />
      <FloatingPolaroids />

      <div className="relative mx-auto w-full max-w-[900px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="mb-10 text-center sm:mb-14"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-amber-200/50">
            Issue No. {config.ageTransition.to}
          </span>
          <h2 className="mt-3 font-display text-[32px] font-bold leading-tight text-amber-50/90 sm:text-[50px]">
            The Sketchbook
          </h2>
          <p className="mx-auto mt-3 max-w-[400px] font-serif text-[15px] italic text-white/35 sm:text-[17px]">
            Eight pages, one very good year. Flip through them.
          </p>
        </motion.div>

        <Flipbook />
      </div>
    </section>
  );
}
