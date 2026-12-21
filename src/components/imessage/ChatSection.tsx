import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import config from "@/config";
import { useInView } from "@/hooks/useInView";

/* ------------------------------------------------------------------ */
/*  Typing indicator                                                   */
/* ------------------------------------------------------------------ */

function TypingDots() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: 8 }}
      transition={{ duration: 0.25 }}
      className="flex items-center gap-[5px] rounded-[19px] bg-white/12 px-4 py-3"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-[7px] w-[7px] rounded-full bg-white/70"
          animate={{ y: [0, -5, 0], opacity: [0.45, 1, 0.45] }}
          transition={{
            duration: 1.05,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.16,
          }}
        />
      ))}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Status bar                                                         */
/* ------------------------------------------------------------------ */

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 text-white">
      <span className="tabular text-[12px] font-semibold tracking-[0.02em]">
        4:00 PM
      </span>
      <div className="flex items-center gap-1.5">
        {/* signal bars */}
        <svg viewBox="0 0 18 12" className="h-[11px] w-[17px] fill-white">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" opacity="0.4" />
        </svg>
        {/* wifi */}
        <svg viewBox="0 0 16 12" className="h-[11px] w-[15px] fill-none stroke-white stroke-[1.6]">
          <path d="M1 4.2a10 10 0 0 1 14 0" strokeLinecap="round" />
          <path d="M3.6 7a6.4 6.4 0 0 1 8.8 0" strokeLinecap="round" />
          <path d="M6.2 9.6a2.9 2.9 0 0 1 3.6 0" strokeLinecap="round" />
          <circle cx="8" cy="11" r="0.6" fill="white" stroke="none" />
        </svg>
        {/* battery */}
        <svg viewBox="0 0 26 12" className="h-[12px] w-[25px]">
          <rect
            x="0.6"
            y="0.6"
            width="22"
            height="10.8"
            rx="3"
            className="fill-none stroke-white/45"
            strokeWidth="1"
          />
          <rect x="2.2" y="2.2" width="16" height="7.6" rx="1.6" className="fill-white" />
          <path d="M24 4.2v3.6a2 2 0 0 0 0-3.6Z" className="fill-white/45" />
        </svg>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main section                                                       */
/* ------------------------------------------------------------------ */

export default function ChatSection() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const [visibleCount, setVisibleCount] = useState(0);
  const [typing, setTyping] = useState(false);
  const [read, setRead] = useState(false);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const play = useCallback(() => {
    clearTimers();
    setVisibleCount(0);
    setTyping(false);
    setRead(false);

    const msgs = config.chatMessages;
    let delay = 900;

    msgs.forEach((_, i) => {
      // typing indicator before each message
      timers.current.push(window.setTimeout(() => setTyping(true), delay));
      delay += 1150;
      timers.current.push(
        window.setTimeout(() => {
          setTyping(false);
          setVisibleCount(i + 1);
        }, delay),
      );
      delay += 750;
    });

    // read receipt after the last message
    timers.current.push(window.setTimeout(() => setRead(true), delay + 400));
  }, [clearTimers]);

  useEffect(() => {
    if (inView) play();
    else clearTimers();
    return clearTimers;
  }, [inView, play, clearTimers]);

  const last = config.chatMessages[config.chatMessages.length - 1];

  return (
    <section className="relative w-full overflow-hidden py-16 sm:py-24">
      {/* atmospheric backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_18%_18%,#3a1020_0%,rgba(20,6,14,0.9)_45%,transparent_75%),radial-gradient(ellipse_70%_55%_at_85%_75%,#14143a_0%,rgba(8,8,22,0.9)_45%,transparent_75%),linear-gradient(160deg,#2a0f18_0%,#180d1c_45%,#14142b_100%)]" />
      <div className="paper-grain-dark pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_50%,rgba(255,180,120,0.08),transparent_70%)]" />

      <div ref={ref} className="relative mx-auto flex w-full max-w-[1100px] flex-col items-center px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9 }}
          className="mb-10 text-center sm:mb-14"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-amber-200/50">
            One Last Thing
          </span>
          <h2 className="mt-3 font-display text-[32px] font-bold leading-tight text-amber-50/90 sm:text-[50px]">
            She Said Yes
          </h2>
          <p className="mx-auto mt-3 max-w-[380px] font-serif text-[15px] italic text-white/35 sm:text-[17px]">
            A message I couldn't say out loud.
          </p>
        </motion.div>

        {/* ===== phone ===== */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotateY: -12 }}
          whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[350px]"
          style={{ perspective: 1400 }}
        >
          {/* glow */}
          <div className="pointer-events-none absolute -inset-10 rounded-[60px] bg-[radial-gradient(ellipse_at_center,rgba(255,140,90,0.18),transparent_70%)] blur-2xl" />

          {/* body */}
          <div className="relative rounded-[46px] border border-white/12 bg-[linear-gradient(150deg,#3a3a3f,#131316_35%,#0c0c0e_70%,#2a2a2e)] p-[3px] shadow-[0_44px_90px_rgba(0,0,0,0.8)]">
            {/* screen */}
            <div className="relative overflow-hidden rounded-[43px] bg-[#0a0a0c]">
              {/* dynamic island */}
              <div className="absolute left-1/2 top-[10px] z-30 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.04)]" />

              {/* wallpaper */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_30%_10%,#2c1220_0%,transparent_60%),radial-gradient(ellipse_60%_45%_at_85%_85%,#17173a_0%,transparent_60%),linear-gradient(170deg,#1a0d14,#0c0c12)]" />

              <div className="relative flex h-[640px] flex-col sm:h-[700px]">
                <StatusBar />

                {/* header */}
                <div className="relative z-20 mt-2 flex items-center gap-2.5 border-b border-white/8 bg-black/35 px-4 py-2.5 backdrop-blur-xl">
                  <button
                    type="button"
                    aria-label="Back"
                    className="text-[17px] leading-none text-white/80 transition hover:text-white"
                  >
                    ‹
                  </button>
                  <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(140deg,#d9822b,#7d2233)] text-[15px] font-semibold text-amber-50">
                    {config.contactName.charAt(0)}
                    <span className="absolute bottom-0 right-0 h-[9px] w-[9px] rounded-full border-2 border-[#14121a] bg-emerald-400" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold leading-tight text-white">
                      {config.contactName}
                    </p>
                    <p className="truncate text-[10px] leading-tight text-white/45">
                      {config.contactSubtitle}
                    </p>
                  </div>
                  <span className="flex items-center gap-1 text-[10px] text-white/50">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </span>
                    iMessage · online now
                  </span>
                </div>

                {/* messages */}
                <div className="scrollbar-thin relative z-10 flex-1 overflow-y-auto px-3.5 py-4">
                  <div className="flex flex-col gap-2.5">
                    {config.chatMessages.slice(0, visibleCount).map((m) => (
                      <motion.div
                        key={m.id}
                        initial={{ opacity: 0, y: 14, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          duration: 0.4,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex flex-col items-end"
                      >
                        <div className="max-w-[84%] rounded-[19px] rounded-br-[6px] bg-[linear-gradient(150deg,#c96a3f,#a8492c)] px-3.5 py-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.4)]">
                          <p className="text-[13px] leading-[1.5] text-[#fff5ec]">
                            {m.text}
                          </p>
                        </div>
                        <span className="mt-1 pr-1 text-[9px] text-white/35">
                          {m.time}
                        </span>
                      </motion.div>
                    ))}

                    <AnimatePresence>{typing && <TypingDots />}</AnimatePresence>

                    {read && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="flex flex-col items-end"
                      >
                        <span className="mt-1 pr-1 text-[9px] text-white/35">
                          {last.time}
                        </span>
                        <span className="mt-1 flex items-center gap-1 rounded-full bg-white/8 px-2.5 py-1 text-[10px] font-medium text-white/65">
                          Read
                          <span className="text-[#5ac8fa]">✓✓</span>
                        </span>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* input bar */}
                <div className="relative z-20 flex items-center gap-2 border-t border-white/8 bg-black/45 px-3 py-2.5 backdrop-blur-xl">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[15px] text-white/60">
                    +
                  </span>
                  <div className="flex-1 rounded-full border border-white/12 bg-white/8 px-3.5 py-2 text-[13px] text-white/35">
                    Message
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[linear-gradient(150deg,#d9822b,#a8492c)]">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 translate-x-[1px] fill-white">
                      <path d="M3.4 20.6 21 12 3.4 3.4 3.4 10.2 15 12 3.4 13.8Z" />
                    </svg>
                  </span>
                </div>

                {/* home indicator */}
                <div className="relative z-20 flex justify-center pb-2.5">
                  <span className="h-[5px] w-[120px] rounded-full bg-white/35" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* replay */}
        <motion.button
          type="button"
          onClick={play}
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.04 }}
          className="mt-8 flex items-center gap-2 rounded-full border border-amber-200/25 bg-white/5 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-100/85 backdrop-blur-sm transition hover:bg-white/10"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M20 12a8 8 0 1 1-2.5-5.8" strokeLinecap="round" />
            <path d="M20 4v4h-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Replay
        </motion.button>

        {/* footer credit */}
        <p className="mt-8 text-center font-serif text-[13px] italic text-white/30">
          {config.footerCredit}
        </p>
      </div>
    </section>
  );
}
