import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { useAudioApi } from "@/context/AudioContext";
import config from "@/config";

function fmt(t: number) {
  if (!Number.isFinite(t) || t < 0) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function MiniMusicPlayer() {
  const { playing, currentTime, duration, toggle, seek, loadLocalFile } =
    useAudioApi();
  const [expanded, setExpanded] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const progress = duration > 0 ? currentTime / duration : 0;

  const handleScrub = (clientX: number) => {
    const el = barRef.current;
    if (!el || duration <= 0) return;
    const rect = el.getBoundingClientRect();
    const ratio = (clientX - rect.left) / rect.width;
    seek(ratio);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    handleScrub(e.clientX);
    const move = (ev: PointerEvent) => handleScrub(ev.clientX);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <motion.div
      initial={{ y: 90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[120] flex justify-center px-3 pb-[max(0.7rem,env(safe-area-inset-bottom))] sm:px-5 sm:pb-5"
    >
      <div className="pointer-events-auto w-full max-w-[420px]">
        {/* Expanded panel */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="expanded"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="glass-dark mb-2 rounded-2xl p-4 shadow-[0_18px_50px_rgba(0,0,0,0.6)]">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-amber-50">
                      {config.audio.title}
                    </p>
                    <p className="truncate text-[11px] text-amber-100/45">
                      {config.audio.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="shrink-0 rounded-full border border-amber-200/25 bg-amber-200/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-100 transition hover:bg-amber-200/20"
                  >
                    {uploaded ? "Change" : "Upload"}
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        loadLocalFile(f);
                        setUploaded(true);
                        setExpanded(false);
                      }
                    }}
                  />
                </div>
                <p className="mt-2 text-[10px] leading-relaxed text-amber-100/35">
                  Drop in your own song to test the moment. Everything stays in your
                  browser.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pill */}
        <div className="glass-dark flex items-center gap-3 rounded-2xl p-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.6)]">
          {/* Album art */}
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="group relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-[#6a2b1f] to-[#2a1712] ring-1 ring-white/10"
            aria-label="Toggle player details"
          >
            <img
              src={config.audio.coverImage}
              alt=""
              className="h-full w-full object-cover opacity-90 transition group-hover:scale-105"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[13px]">
              🎵
            </span>
            {playing && (
              <span className="absolute inset-x-0 bottom-0 flex h-[3px] items-end gap-[2px] justify-center bg-black/40 pb-[2px]">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-[2px] rounded-full bg-amber-200"
                    animate={{ height: ["3px", "10px", "3px"] }}
                    transition={{
                      duration: 0.7,
                      repeat: Infinity,
                      delay: i * 0.14,
                    }}
                  />
                ))}
              </span>
            )}
          </button>

          {/* Meta + progress */}
          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="block w-full text-left"
            >
              <p className="truncate text-[12px] font-semibold leading-tight text-amber-50">
                {config.audio.title}
              </p>
              <p className="truncate text-[10px] leading-tight text-amber-100/45">
                {config.audio.subtitle}
              </p>
            </button>

            <div
              ref={barRef}
              onPointerDown={onPointerDown}
              className="relative mt-1.5 h-1.5 w-full cursor-pointer touch-none rounded-full bg-white/12"
              role="slider"
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") seek(progress + 0.05);
                if (e.key === "ArrowLeft") seek(progress - 0.05);
              }}
            >
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#e9a94e,#b85c38)]"
                style={{ width: `${progress * 100}%` }}
              />
              <span
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-50 shadow-[0_0_10px_rgba(233,169,78,0.9)]"
                style={{ left: `${progress * 100}%` }}
              />
            </div>

            <div className="tabular mt-1 flex justify-between text-[9px] text-amber-100/40">
              <span>{fmt(currentTime)}</span>
              <span>{fmt(duration)}</span>
            </div>
          </div>

          {/* Play / pause */}
          <motion.button
            type="button"
            onClick={toggle}
            whileTap={{ scale: 0.9 }}
            aria-label={playing ? "Pause" : "Play"}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(145deg,#e9a94e,#b85c38)] shadow-[0_6px_20px_rgba(217,130,43,0.35)]"
          >
            {playing ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-black/80">
                <rect x="6" y="5" width="4" height="14" rx="1.2" />
                <rect x="14" y="5" width="4" height="14" rx="1.2" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-black/85">
                <path d="M8 5.5v13a1 1 0 0 0 1.53.85l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5Z" />
              </svg>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
