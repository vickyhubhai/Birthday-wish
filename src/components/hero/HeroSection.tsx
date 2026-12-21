import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import config from "@/config";
import { useElapsed } from "@/hooks/useElapsed";
import { useAudioApi } from "@/context/AudioContext";
import { DigitStripBackground, OdometerDigit } from "./Odometer";
import FireBurnCanvas from "./FireBurnCanvas";
import {
  Balloon,
  BouncingLetters,
  BirthdayCake,
  FloatingHearts,
  SparkleField,
} from "./Celebration";

type Phase = "odometer" | "zoom" | "burn" | "celebrate";

export default function HeroSection() {
  const { from, to } = config.ageTransition;
  const [phase, setPhase] = useState<Phase>("odometer");
  const [zoomed, setZoomed] = useState(false);
  const [burning, setBurning] = useState(false);
  const [burnDone, setBurnDone] = useState(false);
  const [hintPulse, setHintPulse] = useState(0);
  const { play } = useAudioApi();
  const elapsed = useElapsed(config.birthDate);
  const sectionRef = useRef<HTMLElement | null>(null);

  /* Odometer -> Netflix zoom */
  useEffect(() => {
    if (phase !== "odometer") return;
    const id = window.setTimeout(() => {
      setZoomed(true);
      setPhase("zoom");
    }, 2600);
    return () => window.clearTimeout(id);
  }, [phase]);

  /* Zoom settles -> show the tappable 22 */
  useEffect(() => {
    if (phase !== "zoom") return;
    const id = window.setTimeout(() => setPhase("burn"), 1150);
    return () => window.clearTimeout(id);
  }, [phase]);

  const handleTap = () => {
    if (phase !== "burn") return;
    play();
    setBurning(true);
    setHintPulse((n) => n + 1);
    window.setTimeout(() => {
      setBurnDone(true);
      setPhase("celebrate");
    }, 1500);
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#06070a]"
      style={{ minHeight: "100svh" }}
    >
      {/* ================= BACKDROP ================= */}
      <div className="absolute inset-0">
        <AnimatePresence>
          {!zoomed && (
            <motion.div
              key="digit-bg"
              className="absolute inset-0"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.7 } }}
            >
              <DigitStripBackground />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_45%,rgba(80,16,18,0.28),rgba(6,7,10,0.92)_70%)]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* cinematic red atmosphere (appears on zoom) */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: zoomed ? 1 : 0 }}
          transition={{ duration: 1.1 }}
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(140,28,26,0.55) 0%, rgba(58,10,12,0.72) 45%, rgba(8,4,5,1) 100%)",
          }}
        />
        {/* volumetric glow */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: zoomed ? 1 : 0, scale: zoomed ? 1 : 1.25 }}
          transition={{ duration: 1.4 }}
          style={{
            background:
              "radial-gradient(circle 340px at 50% 46%, rgba(255,120,90,0.16), rgba(255,120,90,0) 70%)",
          }}
        />
        <div className="vignette-hard pointer-events-none absolute inset-0" />
      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 py-24">
        <AnimatePresence mode="wait">
          {/* ---------- PHASE: ODOMETER ---------- */}
          {phase === "odometer" && (
            <motion.div
              key="odo"
              className="flex flex-col items-center"
              exit={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
              transition={{ duration: 0.55 }}
            >
              <div className="flex items-end gap-1.5 sm:gap-3">
                <OdometerDigit value={from} delay={120} />
                <OdometerDigit value={from} delay={260} />
              </div>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="mt-8 text-[10px] font-medium uppercase tracking-[0.42em] text-amber-100/50 sm:text-[12px]"
              >
                Counting the Years
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.2, 0.6, 0.2] }}
                transition={{ delay: 1.9, duration: 1.8, repeat: Infinity }}
                className="mt-6 h-px w-24 bg-gradient-to-r from-transparent via-amber-200/40 to-transparent"
              />
            </motion.div>
          )}

          {/* ---------- PHASE: ZOOM / BURN ---------- */}
          {(phase === "zoom" || phase === "burn") && (
            <motion.div
              key="zoom"
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.15, filter: "blur(10px)" }}
              transition={{ duration: 0.5 }}
            >
              {/* Netflix-style expanding container */}
              <motion.div
                className="relative flex items-center justify-center"
                initial={{ scaleX: 0.18, scaleY: 0.7, opacity: 0.2 }}
                animate={{ scaleX: 1, scaleY: 1, opacity: 1 }}
                transition={{
                  duration: 1.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {/* glow frame */}
                <motion.div
                  className="absolute -inset-x-16 -inset-y-10 rounded-[40px] opacity-60 blur-3xl"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(255,90,60,0.3), rgba(255,90,60,0) 70%)",
                  }}
                  animate={{ opacity: [0.35, 0.75, 0.35] }}
                  transition={{ duration: 3.4, repeat: Infinity }}
                />

                <motion.button
                  type="button"
                  onClick={handleTap}
                  className="relative block cursor-pointer select-none"
                  aria-label={`Tap ${from} to reveal`}
                  whileTap={{ scale: 0.96 }}
                >
                  {/* digit */}
                  <motion.span
                    className="relative z-10 block font-display text-[150px] font-black leading-none sm:text-[230px]"
                    style={{
                      color: burnDone ? "#ffffff" : "#f4ece2",
                      textShadow:
                        "0 0 60px rgba(255,120,70,0.45), 0 0 140px rgba(255,60,40,0.25), 0 10px 40px rgba(0,0,0,0.6)",
                    }}
                    animate={
                      burning
                        ? { opacity: 0, filter: "blur(18px)", scale: 1.06 }
                        : { opacity: 1, filter: "blur(0px)", scale: 1 }
                    }
                    transition={{ duration: burning ? 1.1 : 0.3 }}
                  >
                    {from}
                  </motion.span>

                  {/* fire canvas overlay */}
                  <FireBurnCanvas
                    text={String(from)}
                    active={burning}
                    onComplete={() => undefined}
                    className="pointer-events-none absolute inset-0 z-20"
                  />
                </motion.button>
              </motion.div>

              {/* tap hint */}
              {phase === "burn" && !burning && (
                <motion.div
                  key={`hint-${hintPulse}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-8 flex flex-col items-center gap-2"
                >
                  <motion.button
                    type="button"
                    onClick={handleTap}
                    className="rounded-full border border-amber-200/30 bg-black/35 px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-amber-100 backdrop-blur-sm transition hover:bg-black/55"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 1.9, repeat: Infinity }}
                  >
                    Tap {from}
                  </motion.button>
                  <span className="text-[10px] tracking-[0.18em] text-amber-100/35">
                    tap the number to begin
                  </span>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* ---------- PHASE: CELEBRATE ---------- */}
          {phase === "celebrate" && (
            <motion.div
              key="celebrate"
              className="relative flex w-full flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              {/* balloons */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {Array.from({ length: 7 }).map((_, i) => (
                  <Balloon key={i} index={i} total={7} />
                ))}
              </div>
              <FloatingHearts count={12} />
              <SparkleField count={24} />

              {/* headline */}
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.8 }}
                className="relative z-10 font-serif text-[26px] italic text-amber-100/85 sm:text-[38px]"
              >
                Happy Birthday!
              </motion.p>

              {/* giant 23 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.55, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 mt-1"
              >
                <motion.div
                  className="absolute -inset-10 rounded-full blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,160,80,0.45), rgba(255,120,50,0) 68%)",
                  }}
                  animate={{ opacity: [0.5, 0.9, 0.5], scale: [0.95, 1.08, 0.95] }}
                  transition={{ duration: 3.2, repeat: Infinity }}
                />
                <span
                  className="relative block font-display text-[130px] font-black leading-none sm:text-[200px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(165deg,#fff6e2 0%,#ffd38f 26%,#e9a94e 48%,#c9603a 74%,#ffd9a0 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    filter:
                      "drop-shadow(0 0 42px rgba(255,150,70,0.55)) drop-shadow(0 12px 30px rgba(0,0,0,0.6))",
                  }}
                >
                  {to}
                </span>
              </motion.div>

              {/* bouncing letters */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.9 }}
                className="relative z-10 mt-4"
              >
                <BouncingLetters />
              </motion.div>

              {/* cake */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75, duration: 0.9 }}
                className="relative z-10 mt-6"
              >
                <BirthdayCake />
              </motion.div>

              {/* name */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="relative z-10 mt-5 font-display text-[19px] font-semibold tracking-[0.06em] text-amber-50/90 sm:text-[26px]"
              >
                {config.recipientName}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ================= LIVE AGE COUNTER ================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: phase === "celebrate" ? 1 : 0, y: phase === "celebrate" ? 0 : 20 }}
        transition={{ delay: 1.05, duration: 0.8 }}
        className="absolute inset-x-0 bottom-0 z-20 flex justify-center px-4 pb-[86px] sm:pb-6"
      >
        <div className="glass-dark flex items-center gap-3 rounded-full px-4 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300/70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-300" />
          </span>
          <span className="tabular text-[12px] font-semibold tracking-[0.06em] text-amber-50 sm:text-[14px]">
            {elapsed.years}y
            <span className="text-amber-100/35"> · </span>
            {elapsed.days}d
            <span className="text-amber-100/35"> · </span>
            {pad(elapsed.hours)}:{pad(elapsed.minutes)}:{pad(elapsed.seconds)}
          </span>
        </div>
      </motion.div>
    </section>
  );
}
