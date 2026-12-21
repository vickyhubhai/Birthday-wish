import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import config from "@/config";
import { PAGE_RENDERERS } from "./pages/PageFrontCover";

const PAGES = config.scrapbookPages;
const TOTAL = PAGES.length;
const TURN = 0.9; // seconds per page turn

/** Spiral binding rings rendered along the left edge of the book. */
function SpiralBinding() {
  return (
    <div className="pointer-events-none absolute left-0 top-0 z-[70] flex h-full w-[26px] -translate-x-1/2 flex-col justify-around sm:w-[32px]">
      {Array.from({ length: 13 }).map((_, i) => (
        <span
          key={i}
          className="relative mx-auto h-[10px] w-[26px] rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.6)] sm:h-[13px] sm:w-[32px]"
          style={{
            background:
              "linear-gradient(180deg,#e6e2da 0%,#a9a49b 32%,#6d6961 58%,#cfccc4 82%,#8b867e 100%)",
          }}
        >
          <span className="absolute left-1/2 top-1/2 h-[3px] w-[4px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/45" />
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Leaf                                                               */
/* ------------------------------------------------------------------ */

/**
 * A single leaf of the book.
 *
 * Leaf `i` holds page `i` on its FRONT and page `i + 1` on its BACK.
 * When flipped forward it rotates -180deg (left edge origin) so the back
 * face becomes the visible right-hand page. When flipped backward it rotates
 * +180deg (right edge origin).
 */
function Leaf({
  index,
  flipped,
  turning,
  direction,
  onFlipEnd,
}: {
  index: number;
  flipped: boolean;
  turning: boolean;
  direction: "next" | "prev";
  onFlipEnd: () => void;
}) {
  const front = PAGES[index];
  const back = PAGES[index + 1];
  const FrontRender = PAGE_RENDERERS[front.id];
  const BackRender = PAGE_RENDERERS[back.id];

  // Target rotation: flipped leaves rest at -180deg (forward) or +180 (back).
  const restRotate = flipped ? -180 : 0;

  const rotateY = turning
    ? direction === "next"
      ? -180
      : 180
    : restRotate;

  return (
    <motion.div
      className="page-3d absolute inset-0"
      initial={false}
      animate={{
        rotateY,
        zIndex: turning ? 80 + index : flipped ? 5 + index : 40 + index,
      }}
      transition={{
        rotateY: { duration: TURN, ease: [0.42, 0.02, 0.2, 1] },
        zIndex: { duration: 0 },
      }}
      onAnimationComplete={() => {
        if (turning) onFlipEnd();
      }}
      style={{
        transformOrigin:
          direction === "next" ? "left center" : "right center",
        willChange: "transform",
      }}
    >
      {/* ---------- FRONT FACE (page `index`) ---------- */}
      <div className="page-3d absolute inset-0 overflow-hidden rounded-[4px] bg-[#efe6d2] shadow-[inset_-16px_0_26px_-16px_rgba(60,40,20,0.55)]">
        <FrontRender page={front} />
        {/* spine crease shading on the binding edge */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-30 w-[13%] bg-[linear-gradient(90deg,rgba(60,40,20,0.38),rgba(60,40,20,0))]" />
        {/* dynamic shadow mid-flip */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-30 bg-[#160f08]"
          initial={{ opacity: 0 }}
          animate={{ opacity: turning ? 0.3 : 0 }}
          transition={{ duration: TURN * 0.45 }}
        />
      </div>

      {/* ---------- BACK FACE (page `index + 1`) ---------- */}
      {/* `.page-back` rotates the face 180deg around Y. The inner wrapper
          counter-rotates 180deg so the page content is NOT mirrored. */}
      <div className="page-3d page-back absolute inset-0 overflow-hidden rounded-[4px] bg-[#efe6d2] shadow-[inset_16px_0_26px_-16px_rgba(60,40,20,0.55)]">
        <div className="absolute inset-0 [transform:rotateY(180deg)] [transform-style:preserve-3d]">
          <BackRender page={back} />
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 z-30 w-[13%] bg-[linear-gradient(270deg,rgba(60,40,20,0.38),rgba(60,40,20,0))]" />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Book                                                               */
/* ------------------------------------------------------------------ */

export default function Flipbook() {
  /** Index of the page currently being displayed (front-facing). */
  const [current, setCurrent] = useState(0);
  /** Set of leaf indices that have been flipped forward (past). */
  const [flipped, setFlipped] = useState<Set<number>>(() => new Set());
  const [turning, setTurning] = useState<{
    leaf: number;
    dir: "next" | "prev";
  } | null>(null);
  const [locked, setLocked] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStart = useRef<number | null>(null);

  const goNext = useCallback(() => {
    if (locked || turning) return;
    if (current >= TOTAL - 1) return;
    setLocked(true);
    setTurning({ leaf: current, dir: "next" });
  }, [current, locked, turning]);

  const goPrev = useCallback(() => {
    if (locked || turning) return;
    if (current <= 0) return;
    setLocked(true);
    // The leaf that shows page `current` on its front is leaf `current - 1`.
    setTurning({ leaf: current - 1, dir: "prev" });
  }, [current, locked, turning]);

  const handleFlipEnd = useCallback(() => {
    setTurning((t) => {
      if (!t) return null;
      if (t.dir === "next") {
        setCurrent((c) => Math.min(TOTAL - 1, c + 1));
        setFlipped((prev) => {
          const next = new Set(prev);
          next.add(t.leaf);
          return next;
        });
      } else {
        setCurrent((c) => Math.max(0, c - 1));
        setFlipped((prev) => {
          const next = new Set(prev);
          next.delete(t.leaf);
          return next;
        });
      }
      return null;
    });
    setLocked(false);
  }, []);

  /* swipe support */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const down = (e: TouchEvent) => {
      touchStart.current = e.touches[0].clientX;
    };
    const up = (e: TouchEvent) => {
      if (touchStart.current === null) return;
      const dx = e.changedTouches[0].clientX - touchStart.current;
      touchStart.current = null;
      if (dx < -45) goNext();
      else if (dx > 45) goPrev();
    };
    el.addEventListener("touchstart", down, { passive: true });
    el.addEventListener("touchend", up, { passive: true });
    return () => {
      el.removeEventListener("touchstart", down);
      el.removeEventListener("touchend", up);
    };
  }, [goNext, goPrev]);

  /* keyboard */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  const RenderCurrent = PAGE_RENDERERS[PAGES[current].id];

  /** Leaves that are still flat (not yet flipped) sit on top of the stack. */
  const flatLeaves = Array.from({ length: TOTAL - 1 }, (_, i) => i).filter(
    (i) => !flipped.has(i) || turning?.leaf === i,
  );
  /** Leaves already turned past — they live under the flat stack. */
  const turnedLeaves = Array.from({ length: TOTAL - 1 }, (_, i) => i).filter(
    (i) => flipped.has(i) && turning?.leaf !== i,
  );

  const jumpTo = (index: number) => {
    if (locked || turning) return;
    if (index === current) return;
    if (index > current) {
      // Flip forward through the pages one at a time.
      setLocked(true);
      setTurning({ leaf: current, dir: "next" });
    } else {
      setLocked(true);
      setTurning({ leaf: index, dir: "prev" });
    }
  };

  return (
    <div className="relative w-full">
      {/* ===== stage ===== */}
      <div
        ref={stageRef}
        className="book-stage relative mx-auto w-full max-w-[440px] select-none sm:max-w-[520px]"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          if (x > rect.width * 0.5) goNext();
          else goPrev();
        }}
      >
        {/* shadow under the book */}
        <div className="absolute inset-x-6 -bottom-6 h-16 rounded-[50%] bg-black/70 blur-2xl" />

        {/* book back cover / page stack edge */}
        <div className="absolute inset-0 translate-x-[3px] translate-y-[3px] rounded-[4px] bg-[#2b2219] shadow-[0_18px_44px_rgba(0,0,0,0.6)]" />

        {/* the book */}
        <div className="book-3d relative aspect-[3/4] w-full overflow-visible rounded-[4px] bg-[#efe6d2] shadow-[0_26px_60px_rgba(0,0,0,0.7)]">
          {/* turned (past) leaves — rendered first, underneath */}
          {turnedLeaves.map((i) => (
            <Leaf
              key={`t-${i}`}
              index={i}
              flipped
              turning={false}
              direction="next"
              onFlipEnd={handleFlipEnd}
            />
          ))}

          {/* the visible right-hand page (bottom-most flat layer) */}
          <div className="page-3d absolute inset-0 z-[30] overflow-hidden rounded-[4px]">
            <RenderCurrent page={PAGES[current]} />
            <div className="pointer-events-none absolute inset-y-0 left-0 z-30 w-[11%] bg-[linear-gradient(90deg,rgba(60,40,20,0.32),rgba(60,40,20,0))]" />
          </div>

          {/* flat leaves — on top, the topmost is the next to turn */}
          {flatLeaves.map((i) => (
            <Leaf
              key={`f-${i}`}
              index={i}
              flipped={false}
              turning={turning?.leaf === i}
              direction={turning?.dir ?? "next"}
              onFlipEnd={handleFlipEnd}
            />
          ))}

          {/* spiral binding */}
          <SpiralBinding />
        </div>
      </div>

      {/* ===== controls ===== */}
      <div className="mt-8 flex items-center justify-center gap-3 sm:mt-10 sm:gap-4">
        <motion.button
          type="button"
          onClick={goPrev}
          disabled={current === 0 || locked}
          whileTap={current === 0 ? undefined : { scale: 0.94 }}
          className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-4 py-2.5 text-[11px] font-medium tracking-[0.12em] text-amber-100/80 backdrop-blur-sm transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 sm:px-5 sm:text-[12px]"
        >
          <span className="text-[15px] leading-none">‹</span> Prev
        </motion.button>

        <div className="tabular flex min-w-[76px] items-center justify-center gap-1 rounded-full border border-white/10 bg-black/30 px-4 py-2.5 text-[12px] font-semibold text-amber-50 sm:text-[13px]">
          <span>{current + 1}</span>
          <span className="text-amber-100/30">/</span>
          <span className="text-amber-100/55">{TOTAL}</span>
        </div>

        <motion.button
          type="button"
          onClick={goNext}
          disabled={current >= TOTAL - 1 || locked}
          whileTap={current >= TOTAL - 1 ? undefined : { scale: 0.94 }}
          className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-4 py-2.5 text-[11px] font-medium tracking-[0.12em] text-amber-100/80 backdrop-blur-sm transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 sm:px-5 sm:text-[12px]"
        >
          Next <span className="text-[15px] leading-none">›</span>
        </motion.button>
      </div>

      {/* page title + dots */}
      <div className="mt-4 flex flex-col items-center gap-3">
        <AnimatePresence mode="wait">
          <motion.span
            key={PAGES[current].id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="text-[10px] font-semibold uppercase tracking-[0.32em] text-amber-200/55"
          >
            {PAGES[current].title}
          </motion.span>
        </AnimatePresence>
        <div className="flex items-center gap-1.5">
          {PAGES.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => jumpTo(i)}
              aria-label={`Go to page ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current
                  ? "w-6 bg-amber-300/90"
                  : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
