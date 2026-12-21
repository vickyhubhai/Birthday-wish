import { useState } from "react";

/**
 * Infinite gapless marquee. Pauses gently on hover / press.
 */
export default function Marquee({
  items,
  direction = "left",
  variant = "pill",
  duration = 28,
}: {
  items: string[];
  direction?: "left" | "right";
  variant?: "pill" | "tag";
  duration?: number;
}) {
  const [paused, setPaused] = useState(false);
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div
      className="group relative w-full overflow-hidden"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onPointerDown={() => setPaused(true)}
      onPointerUp={() => setPaused(false)}
    >
      <div
        className={`flex w-max items-center ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
        style={{
          animationDuration: `${duration}s`,
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {doubled.map((item, i) =>
          variant === "pill" ? (
            <span
              key={`${item}-${i}`}
              className="mx-1.5 inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-[#e3d3c4] bg-[linear-gradient(135deg,#fdf6ee,#f6e6de)] px-5 py-2.5 text-[13px] font-medium text-[#7a4f38] shadow-[0_2px_10px_rgba(150,100,70,0.08)] transition-transform duration-300 hover:scale-[1.06] hover:shadow-[0_6px_18px_rgba(180,110,70,0.16)] sm:text-[14px]"
            >
              {item}
            </span>
          ) : (
            <span
              key={`${item}-${i}`}
              className="mx-3 inline-flex shrink-0 items-center whitespace-nowrap border-b border-transparent font-display text-[18px] font-medium tracking-[0.02em] text-[#cfc3b2] transition-colors duration-300 hover:border-[#8a6b3f] hover:text-[#8a6b3f] sm:text-[24px]"
            >
              {item}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
