import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import type { Memory } from "@/config";

interface LightboxProps {
  memory: Memory | null;
  onClose: () => void;
}

export default function Lightbox({ memory, onClose }: LightboxProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [downloading, setDownloading] = useState(false);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const srx = useSpring(rx, { stiffness: 140, damping: 18, mass: 0.4 });
  const sry = useSpring(ry, { stiffness: 140, damping: 18, mass: 0.4 });
  const sgx = useSpring(gx, { stiffness: 140, damping: 18 });
  const sgy = useSpring(gy, { stiffness: 140, damping: 18 });

  useEffect(() => {
    if (!memory) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [memory, onClose]);

  useEffect(() => {
    if (memory) {
      setLiked(false);
      setLikeCount(0);
    }
  }, [memory]);

  const handleMove = useCallback(
    (clientX: number, clientY: number, rect: DOMRect) => {
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      ry.set((px - 0.5) * 18);
      rx.set((0.5 - py) * 16);
      gx.set(px * 100);
      gy.set(py * 100);
    },
    [rx, ry, gx, gy],
  );

  const download = () => {
    if (!memory) return;
    setDownloading(true);
    const a = document.createElement("a");
    a.href = memory.imageUrl;
    a.download = `${memory.title.replace(/\s+/g, "-").toLowerCase()}.jpg`;
    a.target = "_blank";
    a.rel = "noreferrer";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => setDownloading(false), 1400);
  };

  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label={memory.title}
        >
          {/* blurred backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-xl"
            onClick={onClose}
            initial={{ backdropFilter: "blur(0px)" }}
            animate={{ backdropFilter: "blur(18px)" }}
            exit={{ backdropFilter: "blur(0px)" }}
          />

          {/* card */}
          <motion.div
            className="relative w-full max-w-[380px] sm:max-w-[440px]"
            initial={{ opacity: 0, scale: 0.9, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 18 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute -top-3 -right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80 backdrop-blur-md transition hover:bg-black/80 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.7}>
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            <motion.div
              style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
              className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#111013] shadow-[0_40px_90px_rgba(0,0,0,0.75)]"
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                handleMove(e.clientX, e.clientY, rect);
              }}
              onPointerLeave={() => {
                rx.set(0);
                ry.set(0);
                gx.set(50);
                gy.set(50);
              }}
              onPointerDown={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                handleMove(e.clientX, e.clientY, rect);
              }}
            >
              {/* specular glare */}
              <div
                className="pointer-events-none absolute inset-0 z-20 mix-blend-soft-light"
                style={{
                  background: `radial-gradient(420px circle at ${sgx}% ${sgy}%, rgba(255,255,255,0.5), transparent 62%)`,
                }}
              />

              {/* image */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-[#3a2f2a] via-[#241d1a] to-[#14100e]">
                <img
                  src={memory.imageUrl}
                  alt={memory.title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    const el = e.currentTarget as HTMLImageElement;
                    el.style.display = "none";
                  }}
                />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl opacity-30">{memory.emoji}</span>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(10,8,7,0.85)_100%)]" />
                <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-amber-100/80 backdrop-blur-sm">
                  {memory.date}
                </span>
              </div>

              {/* info */}
              <div className="relative z-10 px-5 py-5">
                <h3 className="font-display text-[22px] font-semibold leading-tight text-amber-50">
                  {memory.title}
                </h3>
                <p className="mt-1.5 font-serif text-[15px] italic leading-relaxed text-amber-100/55">
                  {memory.caption}
                </p>

                <div className="mt-5 flex items-center gap-2.5">
                  <motion.button
                    type="button"
                    onClick={() => {
                      setLiked((v) => !v);
                      setLikeCount((c) => c + (liked ? -1 : 1));
                    }}
                    whileTap={{ scale: 0.88 }}
                    aria-label="Like memory"
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                      liked
                        ? "border-rose-400/50 bg-rose-500/20 text-rose-300"
                        : "border-white/12 bg-white/5 text-amber-100/60"
                    }`}
                  >
                    <motion.svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill={liked ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth={1.7}
                      animate={liked ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <path d="M12 20.7 4.2 13a4.6 4.6 0 0 1 6.5-6.5l1.3 1.3 1.3-1.3A4.6 4.6 0 1 1 19.8 13Z" strokeLinejoin="round" />
                    </motion.svg>
                  </motion.button>

                  <span className="tabular w-8 text-[12px] text-amber-100/45">
                    {likeCount}
                  </span>

                  <motion.button
                    type="button"
                    onClick={download}
                    whileTap={{ scale: 0.96 }}
                    className="ml-auto flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#e9a94e,#b85c38)] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-black/85 shadow-[0_8px_22px_rgba(217,130,43,0.28)]"
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2}>
                      {downloading ? (
                        <path d="M4 12a8 8 0 1 1 16 0" strokeLinecap="round" />
                      ) : (
                        <>
                          <path d="M12 3v12" strokeLinecap="round" />
                          <path d="M7 11l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M4 20h16" strokeLinecap="round" />
                        </>
                      )}
                    </svg>
                    {downloading ? "Saving" : "Download"}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
