import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import config, { type Memory } from "../config";
import { useInView } from "../hooks/useInView";
import { HeartIcon, SafeImage, SectionHeading } from "./Shared";

export function GreetingSection() {
  return (
    <section id="section-2" className="greeting-section paper-section">
      <span className="made-label">{config.ui.madeForYou as string}</span>
      <div className="editorial-wrap">
        <motion.div className="date-badge" initial={{ rotate: -12, scale: 0.6, opacity: 0 }} whileInView={{ rotate: -4, scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ type: "spring", stiffness: 160, damping: 15 }}>
          <span>{config.birthdayHighlightDate}</span>
          <i />
        </motion.div>
        <div className="editorial-grid">
          <motion.div className="editorial-title" initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8 }}>
            <p className="eyebrow">{config.ui.greetingEyebrow as string}</p>
            <h2>{config.ui.greetingTitle as string}</h2>
            <h3>{config.recipientName}</h3>
          </motion.div>
          <motion.div className="letter-block" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.8, delay: 0.12 }}>
            <span className="letter-initial">{config.recipientName.charAt(0)}</span>
            <p>{config.greetingMessage}</p>
            <div className="letter-signature"><span />{config.contactName}</div>
          </motion.div>
        </div>
      </div>

      <div className="filmstrip" aria-label="Black and white moving memories">
        <div className="filmstrip-track">
          {config.memories.slice(0, 9).map((memory, index) => (
            <div className="film-photo" key={memory.id} style={{ "--film-delay": `${index * -2.65}s` } as CSSProperties}>
              <div className="film-perforations" />
              <SafeImage src={memory.imageUrl} alt={memory.title} grayscale />
              <span>{String(memory.id).padStart(2, "0")}</span>
              <div className="film-perforations is-bottom" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Butterfly({ index }: { index: number }) {
  return (
    <div className={`butterfly butterfly-${index + 1}`} aria-hidden="true">
      <div className="butterfly-body">
        <span className="wing wing-left" />
        <span className="wing wing-right" />
        <i />
      </div>
    </div>
  );
}

export function MemoriesGallery({ onOpen }: { onOpen: (memory: Memory) => void }) {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: "180px", threshold: 0.02 });
  const tilts = [-5, 3, -2, 5, -4, 2, 6, -3, 4, -6, 2, -2];
  return (
    <section id="section-4" ref={ref} className={`memories-section ${inView ? "is-in-view" : "animations-paused"}`}>
      <div className="butterfly-field">{[0, 1, 2, 3].map((index) => <Butterfly key={index} index={index} />)}</div>
      <div className="memories-wrap">
        <SectionHeading eyebrow={config.ui.memoryEyebrow as string} title={config.ui.memoryHeading as string} description={config.ui.memoryIntro as string} />
        <div className="polaroid-grid">
          {config.memories.map((memory, index) => (
            <motion.button
              className="polaroid-card"
              key={memory.id}
              style={{ "--tilt": `${tilts[index]}deg`, "--card-order": index } as CSSProperties}
              onClick={() => onOpen(memory)}
              initial={{ opacity: 0, y: 35, rotate: tilts[index] }}
              whileInView={{ opacity: 1, y: 0, rotate: tilts[index] }}
              whileHover={{ rotate: 0, y: -9, scale: 1.025 }}
              whileTap={{ rotate: 0, scale: 0.98 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (index % 4) * 0.05 }}
              aria-label={`Open ${memory.title}: ${memory.caption}`}
            >
              <span className="polaroid-tape" />
              <SafeImage src={memory.imageUrl} alt={memory.caption} className="polaroid-image" />
              <span className="polaroid-caption"><b>{memory.caption}</b><i>{memory.emoji}</i></span>
              <span className="polaroid-date">{memory.date}</span>
              <span className="heart-sticker"><HeartIcon filled /></span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
