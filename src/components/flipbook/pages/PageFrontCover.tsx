import { motion } from "framer-motion";
import config from "@/config";
import type { ScrapbookPage } from "@/config";

/**
 * Individual scrapbook page renderers.
 * Every page is self-contained and visually distinct.
 */

function TornEdge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        boxShadow:
          "inset 0 0 0 1px rgba(120,95,60,0.12), inset 0 0 40px rgba(90,65,35,0.12)",
      }}
    />
  );
}

export function FrontCover({ page }: { page: ScrapbookPage }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#e9dfc9]">
      <div className="paper-fiber absolute inset-0 opacity-40 mix-blend-multiply" />

      {/* torn collage pieces */}
      <div className="absolute -left-6 top-[12%] h-[26%] w-[58%] rotate-[-8deg] bg-[#d8c6a4] shadow-[0_6px_18px_rgba(90,65,35,0.2)]" />
      <div className="absolute -right-8 bottom-[10%] h-[30%] w-[52%] rotate-[7deg] bg-[#e5c9a8] shadow-[0_6px_18px_rgba(90,65,35,0.18)]" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 30% 25%, rgba(214,175,120,0.35), transparent 60%), radial-gradient(ellipse 50% 40% at 78% 76%, rgba(150,90,70,0.22), transparent 60%)",
        }}
      />

      {/* photo */}
      <div className="absolute left-[8%] top-[16%] w-[46%] rotate-[-4deg]">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#cbbda2] p-1.5 shadow-[0_10px_24px_rgba(80,55,30,0.32)]">
          <img
            src={page.imageUrl ?? config.memories[0].imageUrl}
            alt=""
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
          <span className="absolute inset-0 flex items-center justify-center text-3xl opacity-25">
            {config.memories[0].emoji}
          </span>
        </div>
        <span className="absolute -bottom-4 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-3 bg-[rgba(245,232,200,0.75)] shadow-sm" />
      </div>

      {/* retro camera doodle */}
      <svg
        viewBox="0 0 90 60"
        className="absolute right-[6%] top-[12%] w-[34%] text-[#6b4a2e]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <rect x="6" y="16" width="78" height="38" rx="5" />
        <rect x="28" y="6" width="24" height="12" rx="3" />
        <circle cx="45" cy="35" r="13" />
        <circle cx="45" cy="35" r="7" />
        <circle cx="74" cy="24" r="2.5" fill="currentColor" />
        <path d="M6 28h10" />
      </svg>

      {/* title */}
      <div className="absolute right-[7%] top-[42%] text-right">
        <p className="font-hand text-[11px] uppercase tracking-[0.3em] text-[#8a6b3f]">
          {page.kicker}
        </p>
        <h3 className="mt-1 font-display text-[26px] font-bold leading-[0.95] text-[#3a2c1e] sm:text-[34px]">
          The
          <br />
          Sketchbook
        </h3>
        <p className="mt-1 font-hand text-[15px] text-[#7d5a34]">
          of {config.recipientName}
        </p>
      </div>

      {/* stickers */}
      <div className="absolute bottom-[7%] left-[10%] flex items-end gap-2.5">
        {(page.stickers ?? []).map((s, i) => (
          <motion.span
            key={i}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/55 text-[17px] shadow-[0_3px_9px_rgba(90,65,35,0.22)] backdrop-blur-sm"
            style={{ rotate: `${(i % 2 === 0 ? -1 : 1) * (8 + i * 4)}deg` }}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
          >
            {s}
          </motion.span>
        ))}
      </div>

      {/* date stamp */}
      <span className="absolute right-[8%] bottom-[8%] rotate-[-8deg] rounded-[3px] border-2 border-[#a8412f]/70 px-2 py-1 font-hand text-[13px] font-bold tracking-[0.2em] text-[#a8412f]/75">
        {page.dateStamp}
      </span>

      <TornEdge />
    </div>
  );
}

export function LyricsPage({ page }: { page: ScrapbookPage }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="paper-lined absolute inset-0" />
      <div className="paper-fiber absolute inset-0 opacity-30 mix-blend-multiply" />

      <div className="relative flex h-full flex-col px-[9%] pt-[8%]">
        <p className="font-hand text-[10px] uppercase tracking-[0.28em] text-[#7f6a52]">
          {page.kicker}
        </p>
        <h3 className="mt-1 font-display text-[24px] font-bold text-[#3a3228] sm:text-[32px]">
          {page.title}
        </h3>

        <div className="mt-5 flex-1">
          {(page.lines ?? []).map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="font-hand text-[16px] leading-[2.1] text-[#3f4a55] sm:text-[20px]"
            >
              {i === 1 ? (
                <span className="rounded-[3px] bg-[#ffe9a8]/70 px-1.5 py-[1px]">
                  {line}
                </span>
              ) : (
                line
              )}
            </motion.p>
          ))}
        </div>

        {/* music doodles */}
        <div className="pointer-events-none absolute right-[6%] top-[6%] text-[#7f6a52]">
          <motion.div
            className="flex flex-col gap-1 text-[20px]"
            animate={{ rotate: [-6, 6, -6] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span>🎵</span>
            <span className="ml-4">🎶</span>
          </motion.div>
        </div>

        <svg
          viewBox="0 0 120 40"
          className="pointer-events-none absolute bottom-[6%] right-[8%] w-[42%] text-[#b08968]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M2 26c8 0 8-14 16-14s8 14 16 14 8-14 16-14 8 14 16 14 8-10 16-10 8 8 16 8" />
          <circle cx="96" cy="26" r="5" />
          <path d="M101 26 118 6" />
        </svg>

        <p className="font-hand text-[13px] italic text-[#8a7a63]">{page.note}</p>
      </div>
    </div>
  );
}

export function WineTapePage({ page }: { page: ScrapbookPage }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#efe4cf]">
      <div className="paper-fiber absolute inset-0 opacity-35 mix-blend-multiply" />

      <div className="relative flex h-full flex-col items-center justify-center px-[8%]">
        {/* taped photo */}
        <div className="relative w-[62%] max-w-[220px] rotate-[-2.5deg]">
          <div className="relative aspect-square w-full overflow-hidden bg-[#cbbda2] p-2 shadow-[0_14px_32px_rgba(80,50,30,0.34)]">
            <img
              src={page.imageUrl ?? config.memories[5].imageUrl}
              alt=""
              className="h-full w-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <span className="absolute inset-0 flex items-center justify-center text-4xl opacity-25">
              {config.memories[5].emoji}
            </span>
          </div>

          {/* washi tape strips */}
          <span className="washi-tape absolute -top-3 left-[6%] h-6 w-[42%] rotate-[-8deg] rounded-[2px] bg-[#7d2233]/70 shadow-[0_2px_6px_rgba(60,10,20,0.25)]" />
          <span className="washi-tape absolute -top-3 right-[6%] h-6 w-[38%] rotate-[6deg] rounded-[2px] bg-[#7d2233]/55 shadow-[0_2px_6px_rgba(60,10,20,0.22)]" />
          <span className="washi-tape absolute -bottom-3 left-[10%] h-6 w-[46%] rotate-[4deg] rounded-[2px] bg-[#a03a4a]/60 shadow-[0_2px_6px_rgba(60,10,20,0.22)]" />
          <span className="washi-tape absolute -bottom-3 right-[8%] h-6 w-[36%] rotate-[-5deg] rounded-[2px] bg-[#7d2233]/50 shadow-[0_2px_6px_rgba(60,10,20,0.22)]" />
        </div>

        {/* handwritten note */}
        <div className="mt-[9%] max-w-[78%] text-center">
          <p className="font-hand text-[16px] leading-relaxed text-[#5c4432] sm:text-[19px]">
            {page.note}
          </p>
          <p className="mt-1.5 font-hand text-[13px] text-[#8a6b3f]">
            — sealed with a little extra love
          </p>
        </div>

        {/* wax splatter */}
        <span className="absolute bottom-[6%] right-[10%] h-7 w-7 rounded-full bg-[radial-gradient(circle_at_35%_30%,#a03a4a,#6d1a29)] opacity-80 shadow-[0_2px_6px_rgba(80,20,30,0.4)]" />

        <span className="absolute left-[6%] top-[6%] rotate-[-8deg] rounded-[3px] border-2 border-[#7d2233]/45 px-2 py-0.5 font-hand text-[12px] text-[#7d2233]/70">
          {page.dateStamp}
        </span>
      </div>
    </div>
  );
}

export function FramePage({ page }: { page: ScrapbookPage }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#e4d6ba]">
      <div className="paper-fiber absolute inset-0 opacity-40 mix-blend-multiply" />

      <div className="relative flex h-full flex-col items-center justify-center px-[8%]">
        {/* ornate frame */}
        <div className="relative w-[70%] max-w-[260px]">
          <div className="relative aspect-[4/5] rounded-[6px] border-[7px] border-[#8a6b3f] bg-[#8a6b3f] shadow-[0_16px_38px_rgba(70,48,20,0.4)] sm:border-[9px]">
            {/* inner bevel */}
            <div className="absolute inset-[3px] rounded-[3px] border border-[#c9a86a]/60" />
            <div className="absolute inset-[6px] overflow-hidden bg-[#2a2420] sm:inset-[8px]">
              <img
                src={page.imageUrl ?? config.memories[3].imageUrl}
                alt=""
                className="h-full w-full object-cover opacity-95 sepia-[0.25]"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-5xl opacity-25">
                {config.memories[3].emoji}
              </span>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.5))]" />
            </div>
            {/* corner ornaments */}
            {[
              "left-[-9px] top-[-9px]",
              "right-[-9px] top-[-9px]",
              "left-[-9px] bottom-[-9px]",
              "right-[-9px] bottom-[-9px]",
            ].map((pos, i) => (
              <span
                key={i}
                className={`absolute h-5 w-5 rounded-[3px] bg-[linear-gradient(140deg,#d8b878,#8a6b3f)] shadow-[0_2px_5px_rgba(60,40,15,0.5)] ${pos}`}
              />
            ))}
          </div>
          {/* easel legs */}
          <span className="absolute -bottom-4 left-[12%] h-4 w-1 rotate-[18deg] bg-[#7a5a32]" />
          <span className="absolute -bottom-4 right-[12%] h-4 w-1 -rotate-[18deg] bg-[#7a5a32]" />
        </div>

        <p className="mt-[9%] text-center font-hand text-[16px] text-[#5c4432] sm:text-[19px]">
          {page.note}
        </p>
        <p className="mt-1 text-center font-hand text-[12px] uppercase tracking-[0.22em] text-[#8a6b3f]">
          {page.dateStamp}
        </p>
      </div>
    </div>
  );
}

export function RecorderPage({ page }: { page: ScrapbookPage }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1c1f24]">
      <div className="paper-grain-dark absolute inset-0 opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_25%,rgba(90,120,150,0.18),transparent_70%)]" />

      <div className="relative flex h-full flex-col items-center justify-center px-[8%]">
        <p className="font-hand text-[10px] uppercase tracking-[0.28em] text-[#8fa3b8]">
          {page.kicker}
        </p>
        <h3 className="mt-1 font-display text-[24px] font-bold text-[#e8eef5] sm:text-[32px]">
          {page.title}
        </h3>

        {/* cassette */}
        <div className="relative mt-6 w-[76%] max-w-[290px] rounded-lg bg-[linear-gradient(160deg,#3a424c,#20262d)] p-3 shadow-[0_16px_36px_rgba(0,0,0,0.6)] sm:p-4">
          {/* label */}
          <div className="rounded-sm bg-[linear-gradient(135deg,#e6ddc8,#cbbb9e)] p-2.5">
            <p className="text-center font-hand text-[13px] font-bold text-[#4a3d31]">
              {config.recipientName} · Voice Memo
            </p>
            <p className="mt-0.5 text-center font-hand text-[10px] text-[#7a6b58]">
              side A · {page.kicker}
            </p>
          </div>

          {/* reels */}
          <div className="mt-3 flex items-center justify-between px-2">
            {[0, 1].map((i) => (
              <span key={i} className="relative block">
                <motion.span
                  className="block rounded-full border-[3px] border-[#10151a] bg-[radial-gradient(circle,#4a545f,#222a31)]"
                  style={{ width: 56, height: 56 }}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: i === 0 ? 4 : 6,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="block h-3 w-3 rounded-full bg-[#151a1f] ring-2 ring-[#3d4650]" />
                  </span>
                  {[0, 60, 120, 180, 240, 300].map((a) => (
                    <span
                      key={a}
                      className="absolute left-1/2 top-1/2 h-[24px] w-[3px] origin-top rounded-full bg-[#1b2229]"
                      style={{ transform: `rotate(${a}deg) translateY(-2px)` }}
                    />
                  ))}
                </motion.span>
              </span>
            ))}

            {/* tape window */}
            <div className="h-9 w-[42%] rounded-[3px] border-2 border-[#151a1f] bg-[#0e1216]">
              <div className="flex h-full items-center justify-center gap-[3px]">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-[3px] rounded-full bg-[#2c2620]"
                    style={{ height: `${16 + ((i * 7) % 14)}px` }}
                  />
                ))}
              </div>
            </div>

            <motion.span
              className="block rounded-full border-[3px] border-[#10151a] bg-[radial-gradient(circle,#4a545f,#222a31)]"
              style={{ width: 56, height: 56 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="block h-3 w-3 rounded-full bg-[#151a1f] ring-2 ring-[#3d4650]" />
              </span>
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <span
                  key={a}
                  className="absolute left-1/2 top-1/2 h-[24px] w-[3px] origin-top rounded-full bg-[#1b2229]"
                  style={{ transform: `rotate(${a}deg) translateY(-2px)` }}
                />
              ))}
            </motion.span>
          </div>

          {/* screws + caption */}
          <div className="mt-3 flex items-center justify-between px-1">
            {["left-0 top-0", "right-0 top-0", "left-0 bottom-0", "right-0 bottom-0"].map(
              (p, i) => (
                <span
                  key={i}
                  className={`absolute h-2 w-2 rounded-full bg-[#171d22] ring-1 ring-[#454f59] ${p}`}
                />
              ),
            )}
          </div>
        </div>

        {/* caption */}
        <p className="mt-5 text-center font-serif text-[14px] italic text-[#c8d4e0]/70 sm:text-[16px]">
          {page.note}
        </p>
        <div className="mt-2 flex items-center gap-2">
          {(page.stickers ?? []).map((s, i) => (
            <span key={i} className="text-[16px] opacity-70">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DiskPage({ page }: { page: ScrapbookPage }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f0e9dc]">
      <div className="paper-fiber absolute inset-0 opacity-35 mix-blend-multiply" />

      <div className="relative flex h-full flex-col px-[8%] pt-[7%]">
        <p className="font-hand text-[10px] uppercase tracking-[0.28em] text-[#7f6a52]">
          {page.kicker}
        </p>

        <div className="mt-3 flex flex-1 items-center gap-[6%]">
          {/* vinyl */}
          <div className="relative h-[42%] min-h-[110px] w-[42%] max-w-[170px] shrink-0">
            <motion.div
              className="relative h-full w-full rounded-full"
              style={{
                background:
                  "repeating-radial-gradient(circle at 50% 50%, #171514 0px, #171514 2px, #201d1b 2px, #201d1b 4px)",
                boxShadow: "0 12px 30px rgba(40,30,20,0.45)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              {/* sheen */}
              <span
                className="absolute inset-0 rounded-full opacity-45"
                style={{
                  background:
                    "conic-gradient(from 0deg, rgba(255,255,255,0.18) 0deg, rgba(255,255,255,0) 70deg, rgba(255,255,255,0.16) 150deg, rgba(255,255,255,0) 230deg, rgba(255,255,255,0.2) 300deg, rgba(255,255,255,0) 360deg)",
                }}
              />
              {/* label */}
              <span className="absolute inset-[30%] flex flex-col items-center justify-center rounded-full bg-[radial-gradient(circle,#d9822b,#a14a25)] text-center shadow-inner">
                <span className="font-display text-[9px] font-bold leading-tight text-[#2a1810] sm:text-[11px]">
                  {config.recipientName}
                </span>
                <span className="mt-0.5 font-hand text-[7px] text-[#3a2418] sm:text-[9px]">
                  our rotation
                </span>
              </span>
              {/* spindle hole */}
              <span className="absolute left-1/2 top-1/2 h-[6%] w-[6%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0e0d0c] ring-1 ring-white/10" />
            </motion.div>
            {/* tonearm */}
            <span className="absolute right-[-6%] top-[8%] h-[70%] w-[8px] origin-top-right rotate-[24deg] rounded-full bg-[linear-gradient(180deg,#c9c2b4,#8a8274)] shadow-md" />
            <span className="absolute right-[-14%] top-[4%] h-4 w-6 rounded-sm bg-[#3b3730] shadow-md" />
          </div>

          {/* tracklist */}
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-[22px] font-bold text-[#332b22] sm:text-[30px]">
              {page.title}
            </h3>
            <ul className="mt-2 space-y-[5px]">
              {(page.lines ?? []).map((l, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="truncate font-hand text-[12px] text-[#5c5044] sm:text-[14px]"
                >
                  {l}
                </motion.li>
              ))}
            </ul>
            <p className="mt-2.5 font-hand text-[12px] italic text-[#8a7a63]">
              {page.note}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OldPaperPage({ page }: { page: ScrapbookPage }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="paper-parchment absolute inset-0" />
      <div className="paper-fiber absolute inset-0 opacity-45 mix-blend-multiply" />
      {/* fold creases */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-[rgba(120,85,40,0.18)]" />
      <div className="pointer-events-none absolute inset-x-0 top-1/3 h-px bg-[rgba(120,85,40,0.12)]" />

      <div className="relative flex h-full flex-col px-[10%] pt-[8%] pb-[6%]">
        <p className="font-hand text-[10px] uppercase tracking-[0.28em] text-[#8a6b3f]">
          {page.kicker}
        </p>
        <h3 className="mt-1 font-display text-[24px] font-bold text-[#4a3a24] sm:text-[32px]">
          {page.title}
        </h3>

        <div className="mt-4 flex-1 overflow-hidden font-serif text-[12.5px] leading-[1.95] text-[#4b3c28] sm:text-[14.5px]">
          <p>My dearest {config.recipientName},</p>
          <p className="mt-2">
            I found this letter folded inside an old book of yours, and I read it
            twice before I decided to write one back. The world is loud and
            hurried, but you have always been the quiet, golden part of it.
          </p>
          <p className="mt-2">
            May this year be gentle with you. May you keep your laugh, keep your
            kindness, keep the way you hum when you think nobody is listening.
          </p>
          <p className="mt-2">Always yours, {config.contactName}.</p>
        </div>

        {/* wax seal */}
        <motion.div
          className="absolute bottom-[7%] right-[9%] h-[42px] w-[42px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 34% 28%, #b8455a, #6d1a29 62%, #4d0f1c)",
            boxShadow: "0 5px 12px rgba(70,15,25,0.5), inset 0 -3px 6px rgba(0,0,0,0.35)",
          }}
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="absolute inset-0 flex items-center justify-center font-display text-[17px] font-bold text-[#e8b7bd]/85">
            ♥
          </span>
        </motion.div>
        <span className="absolute bottom-[4%] right-[6%] font-hand text-[11px] italic text-[#7a5f3a]">
          {page.note}
        </span>
      </div>
    </div>
  );
}

export function BackCoverPage({ page }: { page: ScrapbookPage }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#33291f]">
      <div className="leather absolute inset-0" />
      <div className="paper-grain-dark absolute inset-0 opacity-30 mix-blend-overlay" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(220,180,120,0.14),transparent_70%)]" />
      {/* stitched border */}
      <div className="pointer-events-none absolute inset-[9px] rounded-[6px] border border-dashed border-[#c9a86a]/35 sm:inset-[14px]" />

      <div className="relative flex h-full flex-col items-center justify-center px-[10%] text-center">
        <span className="font-hand text-[10px] uppercase tracking-[0.34em] text-[#c9a86a]/70">
          {page.kicker}
        </span>

        {/* monogram */}
        <div className="mt-5 flex h-[86px] w-[86px] items-center justify-center rounded-full border-2 border-[#c9a86a]/45 bg-black/25 shadow-[0_0_40px_rgba(201,168,106,0.18)] sm:h-[110px] sm:w-[110px]">
          <span className="font-display text-[30px] font-bold italic text-[#e3c88f] sm:text-[40px]">
            {config.contactName.charAt(0)}
            <span className="text-[#c9a86a]/70">·</span>
            {config.recipientName.charAt(0)}
          </span>
        </div>

        <p className="mt-6 max-w-[72%] font-serif text-[13px] italic leading-relaxed text-[#d8c39c]/65 sm:text-[15px]">
          {page.note}
        </p>

        {/* vintage stamp */}
        <motion.div
          className="mt-6 rotate-[-8deg] rounded-[4px] border-[2px] border-[#c2553f]/55 px-3.5 py-1.5"
          animate={{ rotate: [-8, -6, -8] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="block text-center font-hand text-[12px] font-bold uppercase tracking-[0.22em] text-[#c2553f]/75">
            {config.birthdayHighlightDate}
          </span>
          <span className="mt-0.5 block text-center font-hand text-[9px] uppercase tracking-[0.2em] text-[#c2553f]/50">
            issue no. 23
          </span>
        </motion.div>

        <div className="mt-6 flex items-center gap-3">
          {(page.stickers ?? []).map((s, i) => (
            <span key={i} className="text-[18px] opacity-70">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export const PAGE_RENDERERS: Record<
  string,
  (props: { page: ScrapbookPage }) => React.JSX.Element
> = {
  "front-cover": FrontCover,
  lyrics: LyricsPage,
  "wine-tape": WineTapePage,
  frame: FramePage,
  recorder: RecorderPage,
  disk: DiskPage,
  "old-paper": OldPaperPage,
  "back-cover": BackCoverPage,
};
