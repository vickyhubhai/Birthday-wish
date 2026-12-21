import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * A single odometer digit that spins vertically through a strip of 0-9
 * and locks onto a target value.
 */
export function OdometerDigit({
  value,
  delay,
  spinDuration = 1400,
  size = "lg",
}: {
  value: number;
  delay: number;
  spinDuration?: number;
  size?: "lg" | "md";
}) {
  const [offset, setOffset] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      started.current = true;
      setOffset(value);
    }, delay);
    return () => window.clearTimeout(id);
  }, [value, delay]);

  const dim = size === "lg" ? "h-[150px] sm:h-[210px]" : "h-[110px] sm:h-[150px]";
  const text = size === "lg" ? "text-[110px] sm:text-[160px]" : "text-[80px] sm:text-[110px]";

  return (
    <div
      className={`relative w-[70px] overflow-hidden sm:w-[104px] ${dim}`}
      style={{ perspective: 900 }}
    >
      {/* top / bottom shading */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[38%] bg-[linear-gradient(180deg,rgba(6,6,8,0.95),rgba(6,6,8,0))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[38%] bg-[linear-gradient(0deg,rgba(6,6,8,0.95),rgba(6,6,8,0))]" />
      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-px -translate-y-1/2 bg-white/5" />

      <motion.div
        className="absolute inset-x-0 top-0 will-change-transform"
        initial={{ y: 0, filter: "blur(0px)" }}
        animate={{
          y: `calc(${-offset * 10}% - ${offset * 0.4}px)`,
          filter:
            started.current && offset === value
              ? "blur(0px)"
              : "blur(2.2px)",
        }}
        transition={{
          y: { duration: spinDuration, ease: [0.16, 1, 0.3, 1] },
          filter: { duration: 0.5 },
        }}
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className={`flex h-[10%] items-center justify-center font-display ${text} font-bold leading-none text-white`}
          >
            {i}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Background of vertical scrolling digit strips.
 */
export function DigitStripBackground() {
  const strips = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = strips.current;
    if (!el) return;
    let raf = 0;
    const children = Array.from(el.children) as HTMLElement[];
    children.forEach((c, i) => {
      c.dataset.speed = String(18 + i * 6);
      c.dataset.offset = String((i * 137) % 400);
    });

    const tick = (now: number) => {
      for (const c of children) {
        const speed = Number(c.dataset.speed ?? 20);
        const off = Number(c.dataset.offset ?? 0);
        const pos = (off + now * 0.001 * speed) % (c.scrollHeight || 1000);
        c.style.transform = `translate3d(0, ${-pos}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const columns = [0, 1, 2, 3, 4, 5, 6, 7];

  return (
    <div
      ref={strips}
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.22]"
      aria-hidden="true"
    >
      <div className="flex h-full w-full justify-between">
        {columns.map((c) => (
          <div
            key={c}
            className="h-full w-[11%] will-change-transform"
            style={{
              filter: c % 2 === 0 ? "blur(0.6px)" : "blur(1.4px)",
            }}
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="flex h-[83px] items-center justify-center font-display text-[58px] font-bold leading-none text-white/25"
              >
                {(c * 3 + i * 7) % 10}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
