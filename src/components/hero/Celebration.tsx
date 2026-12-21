import { motion } from "framer-motion";
import { useMemo } from "react";

const BALLOON_COLORS = [
  { body: "#e35d5d", dark: "#a8323a", hi: "#ff9a9a" },
  { body: "#e8a75c", dark: "#b0712c", hi: "#ffd9a6" },
  { body: "#d98ca6", dark: "#a85371", hi: "#ffc9db" },
  { body: "#8fb8d6", dark: "#5b83a3", hi: "#cfe8f7" },
  { body: "#c9a0dc", dark: "#8e68a4", hi: "#e8d2f5" },
  { body: "#7fae86", dark: "#4f7d5a", hi: "#c2e3c6" },
];

export function Balloon({
  index,
  total,
}: {
  index: number;
  total: number;
}) {
  const c = BALLOON_COLORS[index % BALLOON_COLORS.length];
  const seed = useMemo(() => index * 97 + 13, [index]);
  const left = 6 + (index * 100) / total;
  const drift = ((seed % 40) - 20) * 0.9;
  const delay = (index % 5) * 0.55;
  const dur = 7 + (seed % 5);

  return (
    <motion.div
      className="pointer-events-none absolute bottom-[-8%] will-change-transform"
      style={{ left: `${left}%` }}
      initial={{ y: 140, opacity: 0, scale: 0.7 }}
      animate={{
        y: [140, -520, -560],
        x: [0, drift, -drift * 0.6, drift * 0.4],
        opacity: [0, 1, 1, 0],
        scale: [0.7, 1, 1, 0.94],
        rotate: [0, drift * 0.22, -drift * 0.18, drift * 0.1],
      }}
      transition={{
        duration: dur,
        delay,
        repeat: Infinity,
        ease: [0.3, 0.1, 0.4, 1],
        times: [0, 0.16, 0.82, 1],
      }}
    >
      <div className="relative">
        {/* string */}
        <svg
          width="2"
          height="60"
          viewBox="0 0 2 60"
          className="mx-auto"
          aria-hidden="true"
        >
          <path
            d="M1 0 C 6 18, -4 36, 1 60"
            stroke="rgba(255,235,210,0.5)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
        <div
          className="relative -mt-1 h-[68px] w-[54px] sm:h-[88px] sm:w-[70px]"
          style={{
            background: `radial-gradient(ellipse at 34% 26%, ${c.hi} 0%, ${c.body} 42%, ${c.dark} 100%)`,
            borderRadius: "50% 50% 48% 48% / 58% 58% 42% 42%",
            boxShadow: `inset -8px -12px 22px rgba(0,0,0,0.35), 0 14px 30px rgba(0,0,0,0.4)`,
          }}
        >
          {/* gloss */}
          <span
            className="absolute left-[22%] top-[14%] h-[18%] w-[26%] rounded-full opacity-70"
            style={{
              background:
                "linear-gradient(140deg, rgba(255,255,255,0.85), rgba(255,255,255,0))",
              filter: "blur(1px)",
            }}
          />
          {/* knot */}
          <span
            className="absolute -bottom-[6px] left-1/2 h-[10px] w-[12px] -translate-x-1/2"
            style={{
              background: `linear-gradient(180deg, ${c.body}, ${c.dark})`,
              clipPath: "polygon(50% 0%, 100% 40%, 72% 100%, 28% 100%, 0% 40%)",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

const LETTERS = "HAPPYBIRTHDAY";

export function BouncingLetters() {
  return (
    <div className="pointer-events-none flex flex-wrap items-center justify-center gap-x-[2px] gap-y-1 sm:gap-x-[4px]">
      {LETTERS.split("").map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          className="inline-block font-display text-[26px] font-black leading-none sm:text-[42px]"
          style={{
            backgroundImage:
              "linear-gradient(160deg,#fff3d6 0%,#f0b45e 32%,#d9822b 58%,#a24a2c 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.55))",
          }}
          animate={{
            y: [0, -12, 0, -5, 0],
            rotate: [-4, 4, -3, 3, -4],
            scale: [1, 1.06, 0.97, 1.03, 1],
          }}
          transition={{
            duration: 2.4,
            delay: i * 0.11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {ch}
        </motion.span>
      ))}
    </div>
  );
}

export function BirthdayCake() {
  return (
    <motion.div
      className="pointer-events-none relative"
      initial={{ opacity: 0, y: 40, rotate: -8 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="relative"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          viewBox="0 0 160 130"
          className="h-[120px] w-[150px] drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)] sm:h-[150px] sm:w-[190px]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="cakeBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f7dfc4" />
              <stop offset="100%" stopColor="#d9b187" />
            </linearGradient>
            <linearGradient id="icing" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f3a4ab" />
              <stop offset="100%" stopColor="#cf6b7c" />
            </linearGradient>
            <linearGradient id="candle" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff6e2" />
              <stop offset="100%" stopColor="#e6d0ac" />
            </linearGradient>
            <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffbe6" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#ffc65c" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ff8a1f" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* plate */}
          <ellipse cx="80" cy="120" rx="62" ry="7" fill="#3a2f28" opacity="0.45" />

          {/* bottom tier */}
          <rect x="26" y="74" width="108" height="40" rx="6" fill="url(#cakeBody)" />
          <rect x="26" y="74" width="108" height="8" rx="4" fill="url(#icing)" />
          {/* middle tier */}
          <rect x="42" y="50" width="76" height="30" rx="5" fill="url(#cakeBody)" />
          <rect x="42" y="50" width="76" height="7" rx="3.5" fill="url(#icing)" />
          {/* top tier */}
          <rect x="57" y="32" width="46" height="22" rx="4" fill="url(#cakeBody)" />
          <rect x="57" y="32" width="46" height="6" rx="3" fill="url(#icing)" />

          {/* drips */}
          <path
            d="M38 74 q4 12 9 0 q5 14 10 0 q4 10 8 0 q5 13 9 0 q5 9 9 0 q4 12 9 0 q5 14 10 0 q5 9 9 0 q4 12 9 0"
            fill="none"
            stroke="#cf6b7c"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* sprinkles */}
          {[
            [40, 92, "#e8a75c"],
            [62, 100, "#8fb8d6"],
            [86, 90, "#c9a0dc"],
            [110, 96, "#7fae86"],
            [52, 62, "#e8a75c"],
            [76, 66, "#d98ca6"],
            [98, 60, "#8fb8d6"],
          ].map(([x, y, c], i) => (
            <rect
              key={i}
              x={x as number}
              y={y as number}
              width="4"
              height="4"
              rx="1"
              fill={c as string}
              transform={`rotate(${(i * 37) % 90} ${x} ${y})`}
            />
          ))}

          {/* candles */}
          {[
            { x: 68, h: 22 },
            { x: 80, h: 26 },
            { x: 92, h: 22 },
          ].map((cd, i) => (
            <g key={i}>
              <rect
                x={cd.x - 1.8}
                y={32 - cd.h}
                width="3.6"
                height={cd.h}
                rx="1"
                fill="url(#candle)"
              />
              <rect
                x={cd.x - 1.8}
                y={32 - cd.h}
                width="3.6"
                height={6}
                rx="1"
                fill="#d9a3a8"
              />
              <circle cx={cd.x} cy={30 - cd.h} r="13" fill="url(#flameGlow)" />
              <motion.ellipse
                cx={cd.x}
                cy={29 - cd.h}
                rx="3.4"
                ry="6"
                fill="#ffd166"
                animate={{
                  scaleY: [0.86, 1.16, 0.92, 1.08, 0.9],
                  opacity: [0.85, 1, 0.8, 1, 0.88],
                }}
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.18,
                }}
              />
              <motion.ellipse
                cx={cd.x}
                cy={29 - cd.h}
                rx="1.4"
                ry="3"
                fill="#fffaf0"
                animate={{ scaleY: [0.8, 1.2, 0.9] }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.22,
                }}
              />
            </g>
          ))}
        </svg>
      </motion.div>
    </motion.div>
  );
}

export function FloatingHearts({ count = 12 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: (i * 97) % 100,
        delay: (i % 6) * 1.3,
        dur: 7 + ((i * 13) % 6),
        size: 10 + ((i * 7) % 14),
        emoji: i % 3 === 0 ? "✨" : i % 3 === 1 ? "💫" : "🤍",
      })),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((h) => (
        <motion.span
          key={h.id}
          className="absolute select-none"
          style={{ left: `${h.left}%`, fontSize: h.size }}
          initial={{ y: 260, opacity: 0, rotate: 0 }}
          animate={{
            y: -180,
            opacity: [0, 0.85, 0.85, 0],
            rotate: [0, 18, -14, 6],
          }}
          transition={{
            duration: h.dur,
            delay: h.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {h.emoji}
        </motion.span>
      ))}
    </div>
  );
}

export function SparkleField({ count = 22 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: (i * 53) % 100,
        top: (i * 31) % 100,
        size: 4 + ((i * 5) % 8),
        delay: (i % 7) * 0.6,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((s) => (
        <svg
          key={s.id}
          viewBox="0 0 24 24"
          className="animate-twinkle absolute text-amber-100/70"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
          }}
        >
          <path
            d="M12 0c.5 6.6 4.9 11 11.5 11.5C16.9 12 12.5 16.4 12 23c-.5-6.6-4.9-11-11.5-11.5C7.1 11 11.5 6.6 12 0Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  );
}
