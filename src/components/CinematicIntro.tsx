import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import config from "../config";

const DIGITS = Array.from({ length: 10 }, (_, index) => index);
type Phase = "counting" | "zoom" | "ready" | "burning" | "revealed";

function OdometerDigit({ value, spinning }: { value: number; spinning: boolean }) {
  return (
    <span className={`hero-odometer-digit ${spinning ? "is-spinning" : "is-locked"}`}>
      <span className="hero-odometer-strip" style={{ transform: `translateY(-${value * 10}%)` }}>
        {DIGITS.map((digit) => <b key={digit}>{digit}</b>)}
      </span>
    </span>
  );
}

function FireCanvas({ active, onComplete }: { active: boolean; onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const numberLayer = document.createElement("canvas");
    const numberContext = numberLayer.getContext("2d");
    if (!numberContext) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let start = performance.now();
    let visible = true;
    let completed = false;
    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random(), y: Math.random(), speed: 0.3 + Math.random() * 0.9,
      drift: Math.random() * 2 - 1, size: 1 + Math.random() * 3, seed: Math.random() * 20,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      numberLayer.width = canvas.width;
      numberLayer.height = canvas.height;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      numberContext.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start = performance.now() - Math.min(2400, performance.now() - start);
    });
    visibility.observe(canvas);

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!visible) return;
      const progress = Math.min(1, (now - start) / 2500);
      context.clearRect(0, 0, width, height);
      numberContext.clearRect(0, 0, width, height);
      const fontSize = Math.min(width * 0.56, height * 0.9);
      numberContext.font = `900 ${fontSize}px Geist, Arial, sans-serif`;
      numberContext.textAlign = "center";
      numberContext.textBaseline = "middle";
      numberContext.shadowColor = "rgba(255,118,32,.65)";
      numberContext.shadowBlur = 22 + progress * 28;
      const numberGradient = numberContext.createLinearGradient(0, height * 0.2, 0, height * 0.8);
      numberGradient.addColorStop(0, "#ffffff");
      numberGradient.addColorStop(0.65, "#fff4dc");
      numberGradient.addColorStop(1, "#ff9a38");
      numberContext.fillStyle = numberGradient;
      numberContext.fillText(String(config.ageTransition.from), width / 2, height / 2);
      numberContext.shadowBlur = 0;
      numberContext.globalCompositeOperation = "destination-out";
      const burnLine = height * 0.86 - progress * height * 1.04;
      numberContext.fillRect(0, burnLine, width, height - burnLine + 2);
      for (let index = 0; index < 72; index += 1) {
        const x = (index / 71) * width + Math.sin(index * 8.13 + now * 0.004) * 11;
        const y = burnLine + Math.sin(index * 3.7 + now * 0.006) * 20;
        numberContext.beginPath();
        numberContext.arc(x, y, 5 + ((index * 13) % 19) * progress, 0, Math.PI * 2);
        numberContext.fill();
      }
      numberContext.globalCompositeOperation = "source-over";
      context.drawImage(numberLayer, 0, 0, width, height);

      context.save();
      context.globalCompositeOperation = "lighter";
      for (let index = 0; index < 28; index += 1) {
        const x = (index / 27) * width + Math.sin(index * 5.2 + now * 0.006) * 14;
        const flameHeight = (28 + (index % 7) * 10) * (1 - progress * 0.45);
        const y = burnLine + 10;
        const gradient = context.createRadialGradient(x, y, 0, x, y - flameHeight * 0.4, flameHeight);
        gradient.addColorStop(0, "rgba(255,245,178,.95)");
        gradient.addColorStop(0.25, "rgba(255,151,37,.8)");
        gradient.addColorStop(0.65, "rgba(255,65,10,.35)");
        gradient.addColorStop(1, "rgba(110,10,0,0)");
        context.fillStyle = gradient;
        context.beginPath();
        context.ellipse(x, y - flameHeight * 0.42, 13 + (index % 4) * 3, flameHeight, Math.sin(index + now * 0.003) * 0.18, 0, Math.PI * 2);
        context.fill();
      }
      particles.forEach((particle, index) => {
        const travel = (progress * particle.speed * 1.8 + particle.y) % 1;
        const x = particle.x * width + Math.sin(now * 0.002 + particle.seed) * 35 * particle.drift;
        const y = height * (1 - travel) - progress * 45;
        const alpha = Math.sin(travel * Math.PI) * (0.4 + (index % 4) * 0.15);
        context.fillStyle = index % 3 === 0 ? `rgba(255,238,170,${alpha})` : `rgba(255,101,24,${alpha})`;
        context.shadowColor = "#ff7a1a";
        context.shadowBlur = 10;
        context.beginPath();
        context.arc(x, y, particle.size * (1 - progress * 0.3), 0, Math.PI * 2);
        context.fill();
      });
      context.restore();

      if (progress >= 1 && !completed) {
        completed = true;
        completeRef.current();
      }
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
    };
  }, [active]);

  return <canvas ref={canvasRef} className={`fire-canvas ${active ? "is-active" : ""}`} aria-hidden="true" />;
}

function LiveAgeCounter() {
  const calculate = useCallback(() => {
    const birth = new Date(config.birthDate);
    const now = new Date();
    let years = now.getUTCFullYear() - birth.getUTCFullYear();
    let anniversary = new Date(Date.UTC(now.getUTCFullYear(), birth.getUTCMonth(), birth.getUTCDate(), birth.getUTCHours(), birth.getUTCMinutes(), birth.getUTCSeconds()));
    if (now < anniversary) {
      years -= 1;
      anniversary = new Date(Date.UTC(now.getUTCFullYear() - 1, birth.getUTCMonth(), birth.getUTCDate(), birth.getUTCHours(), birth.getUTCMinutes(), birth.getUTCSeconds()));
    }
    const elapsed = Math.max(0, now.getTime() - anniversary.getTime());
    const days = Math.floor(elapsed / 86_400_000);
    const withinDay = elapsed % 86_400_000;
    const hours = Math.floor(withinDay / 3_600_000);
    const minutes = Math.floor(withinDay / 60_000) % 60;
    const seconds = Math.floor(withinDay / 1000) % 60;
    return `${years}y · ${String(days).padStart(3, "0")}d · ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, []);
  const [value, setValue] = useState(calculate);
  useEffect(() => {
    const timer = window.setInterval(() => setValue(calculate()), 1000);
    return () => window.clearInterval(timer);
  }, [calculate]);
  return (
    <div className="live-age-counter">
      <span>{config.ui.liveAgeLabel as string}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Celebration() {
  const letters = (config.ui.celebrationHeading as string).split("");
  const balloonColors = ["#ef9a9a", "#e8bd78", "#b6a1d8", "#df7892", "#f0c9a6", "#98b8c9", "#c7847e"];
  return (
    <motion.div className="celebration" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
      <div className="balloon-field" aria-hidden="true">
        {balloonColors.map((color, index) => (
          <span className="balloon" key={color} style={{ "--balloon": color, "--left": `${5 + index * 14.5}%`, "--delay": `${index * -0.62}s`, "--drift": `${index % 2 ? 18 : -18}px` } as CSSProperties}><i /></span>
        ))}
      </div>
      <div className="celebration-copy">
        <h1 className="birthday-letters" aria-label={config.ui.celebrationHeading as string}>
          {letters.map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              aria-hidden="true"
              initial={{ y: 70, opacity: 0, rotateX: -70 }}
              animate={{ y: [70, -9, 0], opacity: 1, rotateX: 0 }}
              transition={{ delay: 0.18 + index * 0.045, duration: 0.7, type: "spring", stiffness: 180, damping: 14 }}
            >{letter === " " ? "\u00a0" : letter}</motion.span>
          ))}
        </h1>
        <motion.div className="new-age" initial={{ scale: 0.35, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ delay: 0.55, type: "spring", stiffness: 130, damping: 13 }}>
          {config.ageTransition.to}
        </motion.div>
        <motion.p className="celebration-name" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
          {config.ui.celebrationName as string}
        </motion.p>
      </div>
      <motion.div className="cake-arrival" initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8, type: "spring", stiffness: 110, damping: 15 }}>
        <div className="cake" role="img" aria-label="Birthday cake">
          <div className="candles"><i /><i /><i /></div>
          <div className="cake-top" />
          <div className="cake-layer cake-layer-one"><span>{config.ageTransition.to}</span></div>
          <div className="cake-layer cake-layer-two" />
          <div className="cake-plate" />
        </div>
      </motion.div>
      <LiveAgeCounter />
    </motion.div>
  );
}

export default function CinematicIntro({ active, onStartMusic }: { active: boolean; onStartMusic: () => void }) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("counting");
  const [digits, setDigits] = useState<[number, number]>([0, 0]);

  useEffect(() => {
    if (!active) return;
    const spin = window.setInterval(() => setDigits([Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)]), 75);
    const lock = window.setTimeout(() => {
      window.clearInterval(spin);
      const locked = String(config.ageTransition.from).padStart(2, "0").split("").map(Number) as [number, number];
      setDigits(locked);
      setPhase("zoom");
    }, reduceMotion ? 150 : 1750);
    const ready = window.setTimeout(() => setPhase("ready"), reduceMotion ? 250 : 2700);
    return () => {
      window.clearInterval(spin);
      window.clearTimeout(lock);
      window.clearTimeout(ready);
    };
  }, [active, reduceMotion]);

  const ignite = () => {
    if (phase !== "ready") return;
    onStartMusic();
    setPhase("burning");
  };

  return (
    <section id="section-1" className={`cinematic-intro phase-${phase}`}>
      <div className="number-strips" aria-hidden="true">
        {Array.from({ length: 9 }, (_, index) => (
          <div key={index} style={{ animationDuration: `${12 + index * 1.7}s`, animationDirection: index % 2 ? "reverse" : "normal" }}>
            {Array.from({ length: 5 }, (__, group) => <span key={group}>0123456789</span>)}
          </div>
        ))}
      </div>
      <div className="cinema-atmosphere">
        <img src={config.memories[1].imageUrl} alt="" onError={(event) => { event.currentTarget.style.opacity = "0"; }} />
      </div>
      <div className="floating-wishes" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => <i key={index} style={{ "--x": `${(index * 37) % 100}%`, "--y": `${(index * 61) % 100}%`, "--delay": `${index * -0.42}s` } as CSSProperties}>{index % 3 ? "✦" : "♥"}</i>)}
      </div>

      <AnimatePresence mode="wait">
        {(phase === "counting" || phase === "zoom") && (
          <motion.div className="counting-scene" key="counting" exit={{ opacity: 0, scale: 1.1 }} transition={{ duration: 0.4 }}>
            {phase === "zoom" && <motion.div className="netflix-expand" initial={{ scaleX: 0.025, x: "-45vw", opacity: 0.6 }} animate={{ scaleX: 1, x: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.77, 0, 0.18, 1] }} />}
            <div className="hero-odometer" aria-label={String(config.ageTransition.from)}>
              <OdometerDigit value={digits[0]} spinning={phase === "counting"} />
              <OdometerDigit value={digits[1]} spinning={phase === "counting"} />
            </div>
            <motion.p animate={{ opacity: phase === "zoom" ? 0.7 : 1 }}>{config.ui.countingYears as string}</motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {(phase === "ready" || phase === "burning") && (
        <div className="tap-scene">
          <motion.button
            className="age-number-button"
            onClick={ignite}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: phase === "burning" ? 1.05 : 1, opacity: phase === "burning" ? 0 : 1 }}
            transition={{ duration: phase === "burning" ? 0.25 : 0.6 }}
            aria-label={config.ui.tapHint as string}
            disabled={phase !== "ready"}
          >
            {config.ageTransition.from}
          </motion.button>
          <FireCanvas active={phase === "burning"} onComplete={() => setPhase("revealed")} />
          {phase === "ready" && (
            <motion.button className="tap-hint" onClick={ignite} initial={{ opacity: 0 }} animate={{ opacity: [0.45, 1, 0.45] }} transition={{ duration: 2, repeat: Infinity }}>
              <span />{config.ui.tapHint as string}<span />
            </motion.button>
          )}
        </div>
      )}

      <AnimatePresence>{phase === "revealed" && <Celebration key="celebration" />}</AnimatePresence>
      <div className="cinema-vignette" />
    </section>
  );
}
