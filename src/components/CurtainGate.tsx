import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import config from "../config";
import { SparkleIcon } from "./Shared";

function getRemaining() {
  const total = Math.max(0, new Date(config.countdownTargetDate).getTime() - Date.now());
  return {
    total,
    days: Math.floor(total / 86_400_000),
    hours: Math.floor(total / 3_600_000) % 24,
    seconds: Math.floor(total / 1000) % 60,
  };
}

function CountdownTile({ value, label, wide = false }: { value: number; label: string; wide?: boolean }) {
  const display = wide ? String(value).padStart(3, "0") : String(value).padStart(2, "0");
  return (
    <div className={`countdown-tile ${wide ? "is-wide" : ""}`}>
      <div className="countdown-window" aria-label={`${value} ${label}`}>
        <motion.span
          key={display}
          initial={{ y: "-70%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ type: "spring", stiffness: 240, damping: 25 }}
        >
          {display}
        </motion.span>
      </div>
      <span className="countdown-label">{label}</span>
    </div>
  );
}

export default function CurtainGate({ onEnter }: { onEnter: () => void }) {
  const [remaining, setRemaining] = useState(getRemaining);
  const [parting, setParting] = useState(false);
  const bulbs = useMemo(() => Array.from({ length: 14 }, (_, index) => index), []);

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemaining()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (remaining.total === 0 && !parting) {
      setParting(true);
      const timer = window.setTimeout(onEnter, 650);
      return () => window.clearTimeout(timer);
    }
  }, [remaining.total, onEnter, parting]);

  const open = () => {
    if (parting) return;
    setParting(true);
    window.setTimeout(onEnter, 1050);
  };

  return (
    <motion.section
      id="section-0"
      className={`curtain-gate ${parting ? "is-parting" : ""}`}
      aria-label="Birthday countdown"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 0.65 }}
    >
      <div className="cinema-backdrop" />
      <motion.div
        className="curtain-panel curtain-left"
        animate={parting ? { x: "-102%", scaleX: 0.82 } : { x: "0%", scaleX: 1 }}
        transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="curtain-panel curtain-right"
        animate={parting ? { x: "102%", scaleX: 0.82 } : { x: "0%", scaleX: 1 }}
        transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1] }}
      />
      <div className="curtain-sheen" />
      <div className="marquee-frame frame-left" aria-hidden="true">
        {bulbs.map((bulb) => <i key={bulb} style={{ animationDelay: `${bulb * 0.13}s` }} />)}
      </div>
      <div className="marquee-frame frame-right" aria-hidden="true">
        {bulbs.map((bulb) => <i key={bulb} style={{ animationDelay: `${bulb * 0.13 + 0.4}s` }} />)}
      </div>

      <button className="preview-button" onClick={open} disabled={parting}>{config.ui.preview as string}</button>

      <motion.div className="curtain-content" animate={parting ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }} transition={{ duration: 0.38 }}>
        <div className="gold-ticker">
          <div className="gold-ticker-track">
            {[0, 1].map((group) => (
              <div className="gold-ticker-group" key={group} aria-hidden={group === 1}>
                {Array.from({ length: 6 }, (_, index) => <span key={index}>{config.ui.curtainTicker as string}</span>)}
              </div>
            ))}
          </div>
        </div>

        <div className="showing-lockup">
          <div className="showing-title">
            <SparkleIcon />
            <h1>{config.ui.nowShowing as string}</h1>
            <SparkleIcon />
          </div>
          <p className="production">{config.ui.production as string}</p>
        </div>

        <div className="curtain-countdown">
          <p className="days-caption">{config.ui.daysToCurtain as string}</p>
          <div className="countdown-row">
            <CountdownTile value={remaining.days} label={(config.ui.countdownLabels as string[])[0]} wide />
            <CountdownTile value={remaining.hours} label={(config.ui.countdownLabels as string[])[1]} />
            <CountdownTile value={remaining.seconds} label={(config.ui.countdownLabels as string[])[2]} />
          </div>
          <div className="perforation" />
          <p className="doors-copy">{config.ui.doorsOpen as string}</p>
        </div>
      </motion.div>
      <div className="curtain-vignette" />
    </motion.section>
  );
}
