import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import config from "@/config";
import { useCountdown } from "@/hooks/useCountdown";

/* ------------------------------------------------------------------ */
/*  Small shared bits                                                  */
/* ------------------------------------------------------------------ */

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 0c.5 6.6 4.9 11 11.5 11.5C16.9 12 12.5 16.4 12 23c-.5-6.6-4.9-11-11.5-11.5C7.1 11 11.5 6.6 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MarqueeBulbs({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`pointer-events-none absolute top-0 z-30 hidden h-full w-[26px] flex-col items-center justify-around py-6 sm:flex ${
        side === "left" ? "left-0" : "right-0"
      }`}
    >
      {Array.from({ length: 11 }).map((_, i) => (
        <span
          key={i}
          className="animate-bulb h-[7px] w-[7px] rounded-full bg-amber-200 shadow-[0_0_10px_3px_rgba(255,198,110,0.75)]"
          style={{ animationDelay: `${(i % 4) * 0.42}s` }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Curtain panel (one half)                                           */
/* ------------------------------------------------------------------ */

function CurtainPanel({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`absolute inset-y-0 w-1/2 overflow-hidden ${
        side === "left" ? "left-0" : "right-0"
      }`}
      style={{
        transformOrigin: side === "left" ? "left center" : "right center",
      }}
    >
      {/* base velvet */}
      <div className="absolute inset-0 bg-[#5e0d16]" />

      {/* vertical pleats */}
      <div className="velvet-fold absolute inset-0 flex">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={`fold-${i}`} className="velvet-fold h-full flex-1" />
        ))}
      </div>

      {/* soft sheen sweeping the top */}
      <div className="absolute inset-x-0 top-0 h-1/3 bg-[linear-gradient(180deg,rgba(255,214,170,0.18),rgba(255,214,170,0)_70%)]" />
      {/* deep shadow gathering at the bottom hem */}
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-[linear-gradient(0deg,rgba(0,0,0,0.72),rgba(0,0,0,0))]" />
      {/* fabric grain */}
      <div className="velvet-grain absolute inset-0 opacity-70 mix-blend-overlay" />
      <div className="velvet-noise absolute inset-0 opacity-[0.16] mix-blend-overlay" />

      {/* inner edge fold shadow where the two halves meet */}
      <div
        className={`absolute inset-y-0 w-16 bg-[linear-gradient(${side === "left" ? "90deg" : "270deg"},rgba(0,0,0,0.75),rgba(0,0,0,0))]`}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Countdown box                                                      */
/* ------------------------------------------------------------------ */

function CountBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex min-w-[62px] flex-col items-center gap-1 rounded-lg border border-white/10 bg-black/45 px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_28px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:min-w-[74px] sm:py-3">
      <span className="tabular text-[22px] font-semibold leading-none text-amber-50 sm:text-[26px]">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-[8px] font-medium uppercase tracking-[0.22em] text-amber-200/55 sm:text-[9px]">
        {label}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main gate                                                          */
/* ------------------------------------------------------------------ */

export default function CurtainGate({
  onPreview,
}: {
  onPreview: () => void;
}) {
  const { days, hours, minutes, seconds } = useCountdown(
    config.countdownTargetDate,
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 60);
    return () => window.clearTimeout(id);
  }, []);

  const ticker = useMemo(
    () =>
      Array.from({ length: 14 }).map(
        () => `SAVE THE DATE · ${config.birthdayHighlightDate.toUpperCase()} ·`,
      ),
    [],
  );

  return (
    <motion.div
      className="fixed inset-0 z-[200] overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeInOut" } }}
    >
      {/* cinematic room behind the curtains */}
      <div className="absolute inset-0 bg-[#0a0605]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_42%_at_50%_46%,rgba(140,26,32,0.5)_0%,rgba(30,8,10,0.9)_60%,rgba(6,3,3,1)_100%)]" />

      {/* marquee ticker */}
      <div className="absolute inset-x-0 top-0 z-40 h-9 overflow-hidden border-b border-amber-300/15 bg-[linear-gradient(180deg,rgba(28,14,8,0.95),rgba(12,7,5,0.85))] sm:h-10">
        <div className="animate-marquee-left flex w-max items-center gap-8 py-2 will-change-transform">
          {[...ticker, ...ticker].map((t, i) => (
            <span
              key={i}
              className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.3em] text-amber-200/80 sm:text-[11px]"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-[linear-gradient(0deg,rgba(6,3,3,0.85),transparent)]" />
      </div>

      {/* side marquee frames */}
      <MarqueeBulbs side="left" />
      <MarqueeBulbs side="right" />

      {/* PREVIEW button */}
      <motion.button
        type="button"
        onClick={onPreview}
        initial={{ opacity: 0, y: -12 }}
        animate={mounted ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.35, duration: 0.6 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="absolute right-3 top-[46px] z-50 rounded-full border border-amber-200/35 bg-black/45 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-amber-100 shadow-[0_0_22px_rgba(217,130,43,0.25)] backdrop-blur-md sm:right-6 sm:top-[52px] sm:px-5 sm:text-[11px]"
      >
        Preview
      </motion.button>

      {/* center stack */}
      <div className="absolute inset-0 z-40 flex flex-col items-center justify-center px-6 pt-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          {/* NOW SHOWING */}
          <div className="flex items-center gap-3">
            <Sparkle className="h-3 w-3 text-amber-200/80" />
            <span className="text-[13px] font-semibold uppercase tracking-[0.42em] text-amber-50 sm:text-[15px]">
              Now Showing
            </span>
            <Sparkle className="h-3 w-3 text-amber-200/80" />
          </div>

          <p className="mt-3 font-serif text-[15px] italic text-amber-100/60 sm:text-[17px]">
            a {config.recipientName} production
          </p>

          <div className="mt-9 flex items-center gap-3 sm:mt-11">
            <span className="h-px w-7 bg-amber-200/30 sm:w-10" />
            <span className="text-[9px] font-medium uppercase tracking-[0.34em] text-amber-200/60 sm:text-[10px]">
              Days to Curtain
            </span>
            <span className="h-px w-7 bg-amber-200/30 sm:w-10" />
          </div>

          <div className="mt-3 flex items-center gap-2.5 sm:gap-3.5">
            <CountBox value={days} label="Days" />
            <CountBox value={hours} label="Hrs" />
            <CountBox value={minutes} label="Min" />
            <CountBox value={seconds} label="Sec" />
          </div>

          <p className="mt-8 text-[9px] font-medium uppercase tracking-[0.32em] text-amber-100/45 sm:mt-10 sm:text-[10px]">
            Doors open at midnight, IST
          </p>
        </motion.div>
      </div>

      {/* spotlight + vignette overlays */}
      <div className="spotlight-falloff pointer-events-none absolute inset-0 z-[35]" />
      <div className="vignette-hard pointer-events-none absolute inset-0 z-[36]" />

      {/* curtains (drawn last so they sit over the room) */}
      <div className="absolute inset-0 z-[38]">
        {/* left half */}
        <motion.div
          className="absolute inset-y-0 left-0 w-1/2"
          initial={{ x: 0 }}
          exit={{ x: "-102%", transition: { duration: 1.15, ease: [0.76, 0, 0.24, 1] } }}
        >
          <CurtainPanel side="left" />
        </motion.div>
        {/* right half */}
        <motion.div
          className="absolute inset-y-0 right-0 w-1/2"
          initial={{ x: 0 }}
          exit={{ x: "102%", transition: { duration: 1.15, ease: [0.76, 0, 0.24, 1] } }}
        >
          <CurtainPanel side="right" />
        </motion.div>
      </div>

      {/* curtain header valance */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[39] h-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.85),rgba(0,0,0,0))]" />
    </motion.div>
  );
}

export { AnimatePresence };
