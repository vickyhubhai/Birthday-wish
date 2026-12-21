import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import config, { type Memory } from "../config";
import { CloseIcon, DownloadIcon, HeartIcon, SafeImage } from "./Shared";

function LightboxContent({ memory, onClose }: { memory: Memory; onClose: () => void }) {
  const [liked, setLiked] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const dragging = useRef(false);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 22, mass: 0.7 });
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 22, mass: 0.7 });

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", keydown);
    };
  }, [onClose]);

  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" && !dragging.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5));
    const y = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5));
    rawRotateY.set(x * 18);
    rawRotateX.set(y * -18);
    cardRef.current?.style.setProperty("--glare-x", `${(x + 0.5) * 100}%`);
    cardRef.current?.style.setProperty("--glare-y", `${(y + 0.5) * 100}%`);
  };
  const resetTilt = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    dragging.current = false;
  };

  const download = async () => {
    if (downloading) return;
    setDownloading(true);
    const filename = `${memory.title.toLowerCase().replace(/\s+/g, "-")}-sweety.jpg`;
    try {
      const response = await fetch(memory.imageUrl, { mode: "cors" });
      if (!response.ok) throw new Error("Image request failed");
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch {
      const anchor = document.createElement("a");
      anchor.href = memory.imageUrl;
      anchor.download = filename;
      anchor.target = "_blank";
      anchor.rel = "noreferrer";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <motion.div className="lightbox-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onPointerDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <motion.div
        ref={cardRef}
        className="lightbox-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        initial={{ opacity: 0, scale: 0.82, y: 35 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", stiffness: 190, damping: 24 }}
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        onPointerDown={(event) => { dragging.current = true; event.currentTarget.setPointerCapture(event.pointerId); }}
        onPointerMove={tilt}
        onPointerUp={resetTilt}
        onPointerCancel={resetTilt}
        onPointerLeave={(event) => { if (event.pointerType === "mouse") resetTilt(); }}
      >
        <div className="lightbox-glare" />
        <button ref={closeRef} className="lightbox-close" onClick={onClose} aria-label={config.ui.closeLabel as string}><CloseIcon /></button>
        <SafeImage src={memory.imageUrl} alt={memory.caption} className="lightbox-photo" />
        <div className="lightbox-copy">
          <div><span>{memory.date}</span><h3 id="lightbox-title">{memory.title}</h3><p>{memory.caption} {memory.emoji}</p></div>
          <motion.button className={`like-button ${liked ? "is-liked" : ""}`} onClick={() => setLiked((value) => !value)} whileTap={{ scale: 0.75 }} aria-label={config.ui.likeLabel as string} aria-pressed={liked}>
            <motion.span animate={liked ? { scale: [1, 1.45, 1], rotate: [0, -12, 0] } : { scale: 1 }}><HeartIcon filled={liked} /></motion.span>
          </motion.button>
        </div>
        <button className="download-button" onClick={download} disabled={downloading}><DownloadIcon />{downloading ? config.ui.downloadPreparing as string : config.ui.download as string}</button>
        {liked && <div className="like-particles" aria-hidden="true">{Array.from({ length: 6 }, (_, index) => <motion.i key={index} initial={{ opacity: 1, x: 0, y: 0, scale: 0 }} animate={{ opacity: 0, x: (index - 2.5) * 15, y: -35 - (index % 2) * 15, scale: 1 }}><HeartIcon filled /></motion.i>)}</div>}
      </motion.div>
    </motion.div>
  );
}

export default function Lightbox({ memory, onClose }: { memory: Memory | null; onClose: () => void }) {
  return <AnimatePresence>{memory && <LightboxContent key={memory.id} memory={memory} onClose={onClose} />}</AnimatePresence>;
}
