import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import config, { type Memory } from "../config";
import { useInView } from "../hooks/useInView";
import { SafeImage, SectionHeading } from "./Shared";

function Starfield({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    let width = 0;
    let height = 0;
    let animation = 0;
    const stars = Array.from({ length: 150 }, (_, index) => ({
      x: ((index * 73.37) % 100) / 100,
      y: ((index * 41.73 + 13) % 100) / 100,
      radius: 0.35 + (index % 7) * 0.18,
      phase: index * 0.71,
    }));
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const render = (time: number) => {
      context.clearRect(0, 0, width, height);
      stars.forEach((star, index) => {
        const alpha = 0.25 + (Math.sin(time * 0.0014 + star.phase) + 1) * 0.3;
        context.beginPath();
        context.fillStyle = index % 11 === 0 ? `rgba(235,190,164,${alpha})` : `rgba(215,224,255,${alpha})`;
        context.arc(star.x * width, star.y * height, star.radius, 0, Math.PI * 2);
        context.fill();
      });
      context.lineWidth = 0.55;
      for (let index = 5; index < 38; index += 1) {
        const star = stars[index];
        const next = stars[index + 1];
        const distance = Math.hypot((star.x - next.x) * width, (star.y - next.y) * height);
        if (distance < 170) {
          context.strokeStyle = `rgba(151,155,204,${0.08 + Math.sin(time * 0.0006 + index) * 0.025})`;
          context.beginPath();
          context.moveTo(star.x * width, star.y * height);
          context.lineTo(next.x * width, next.y * height);
          context.stroke();
        }
      }
      animation = requestAnimationFrame(render);
    };
    animation = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animation);
      resizeObserver.disconnect();
    };
  }, [active]);
  return <canvas ref={canvasRef} className="starfield-canvas" aria-hidden="true" />;
}

function UniverseCard({ memory, index, onOpen, springX, springY }: {
  memory: Memory;
  index: number;
  onOpen: (memory: Memory) => void;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
}) {
  const depth = 5 + (index % 4) * 4;
  const x = useTransform(springX, (value) => value * depth);
  const y = useTransform(springY, (value) => value * depth);
  return (
    <motion.div className={`universe-card-position position-${index + 1}`} style={{ x, y }}>
      <div className="universe-card-drift" style={{ "--card-index": index } as CSSProperties}>
        <motion.button className="universe-card" onClick={() => onOpen(memory)} whileHover={{ scale: 1.06, rotate: 0 }} whileTap={{ scale: 0.96 }} aria-label={`Open ${memory.title}`}>
          <SafeImage src={memory.imageUrl} alt={memory.caption} />
          <span><b>{memory.title}</b><i>{memory.date}</i></span>
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function Universe({ onOpen }: { onOpen: (memory: Memory) => void }) {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: "100px", threshold: 0.04 });
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 65, damping: 22 });
  const springY = useSpring(rawY, { stiffness: 65, damping: 22 });
  const parallax = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set(((event.clientX - rect.left) / rect.width - 0.5) * -2);
    rawY.set(((event.clientY - rect.top) / rect.height - 0.5) * -2);
  };
  return (
    <section id="section-7" ref={ref} className={`universe-section ${inView ? "is-in-view" : "animations-paused"}`}>
      <Starfield active={inView} />
      <div className="universe-glow" />
      <SectionHeading dark eyebrow={config.ui.universeEyebrow as string} title={config.ui.universeHeading as string} description={config.ui.universeIntro as string} />
      <div className="constellation-board" onPointerMove={parallax} onPointerLeave={() => { rawX.set(0); rawY.set(0); }}>
        <svg className="constellation-lines" viewBox="0 0 1000 650" preserveAspectRatio="none" aria-hidden="true"><path d="M90 180 250 90 410 205 590 95 790 180 910 95M180 510 330 390 515 510 700 400 870 520M250 90 330 390M590 95 515 510M790 180 700 400" /></svg>
        {config.memories.slice(0, 9).map((memory, index) => <UniverseCard key={memory.id} memory={memory} index={index} onOpen={onOpen} springX={springX} springY={springY} />)}
      </div>
      <p className="universe-hint">{config.ui.memoryIntro as string}</p>
    </section>
  );
}
