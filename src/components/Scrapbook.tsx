import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import config, { type ScrapbookPage } from "../config";
import { useInView } from "../hooks/useInView";
import { HeartIcon, MusicIcon, SafeImage, SectionHeading } from "./Shared";

function PageFooter({ children }: { children: string }) {
  return <div className="scrap-page-footer"><span />{children}<span /></div>;
}

function PageArtwork({ page, active }: { page: ScrapbookPage; active: boolean }) {
  switch (page.type) {
    case "Front Cover":
      return (
        <div className="page-art cover-art">
          <div className="cover-edition">THE BIRTHDAY SCRAPBOOK · VOL. XXIII</div>
          <div className="cover-title"><span>the little universe of</span><h3>{page.title}</h3><p>{page.subtitle}</p></div>
          <div className="retro-camera" aria-hidden="true"><div className="camera-flash" /><div className="camera-lens"><i /></div><span /></div>
          <SafeImage src={page.imageUrl!} alt={page.title} className="cover-photo" />
          <div className="cover-stickers">{page.stickers?.map((sticker, index) => <i key={sticker} style={{ "--sticker": index } as CSSProperties}>{sticker}</i>)}</div>
          <PageFooter>{page.footer}</PageFooter>
        </div>
      );
    case "Lyrics":
      return (
        <div className="page-art lyrics-art">
          <div className="music-doodle"><MusicIcon /><span>♪</span><span>♫</span></div>
          <p className="handwritten-kicker">{page.subtitle}</p>
          <h3>{page.title}</h3>
          <div className="lyric-lines">{page.lines?.map((line, index) => <p key={line} style={{ "--line": index } as CSSProperties}>{line}</p>)}</div>
          <blockquote>{page.highlight}</blockquote>
          <div className="tiny-staff" aria-hidden="true"><i /><i /><i /><i /><i /><b>♪</b><b>♫</b></div>
          <PageFooter>{page.footer}</PageFooter>
        </div>
      );
    case "Wine Tape":
      return (
        <div className="page-art wine-art">
          <p className="handwritten-kicker">{page.subtitle}</p>
          <h3>{page.title}</h3>
          <div className="taped-photo">
            <SafeImage src={page.imageUrl!} alt={page.title} />
            <span className="wine-tape tape-one" /><span className="wine-tape tape-two" />
          </div>
          <p className="wine-note">{page.note}</p>
          <HeartIcon filled />
          <PageFooter>{page.footer}</PageFooter>
        </div>
      );
    case "Frame":
      return (
        <div className="page-art frame-art">
          <p className="frame-museum">{page.subtitle}</p>
          <div className="ornate-frame">
            <div className="frame-inner"><SafeImage src={page.imageUrl!} alt={page.title} /><span>{page.date}</span></div>
            <i className="frame-corner corner-one" /><i className="frame-corner corner-two" /><i className="frame-corner corner-three" /><i className="frame-corner corner-four" />
          </div>
          <h3>{page.title}</h3>
          <PageFooter>{page.footer}</PageFooter>
        </div>
      );
    case "Recorder":
      return (
        <div className="page-art recorder-art">
          <p className="recorder-label">{page.subtitle}</p>
          <h3>{page.title}</h3>
          <div className={`cassette ${active ? "is-playing" : ""}`}>
            <div className="cassette-screws"><i /><i /><i /><i /></div>
            <div className="cassette-label"><span>SWEETY · SIDE B</span><div className="reel-window"><div className="reel"><i /><i /><i /></div><b /><div className="reel"><i /><i /><i /></div></div><small>{page.duration}</small></div>
            <div className="cassette-trapezoid"><i /><i /></div>
          </div>
          <div className="voice-wave" aria-hidden="true">{Array.from({ length: 25 }, (_, index) => <i key={index} style={{ height: `${8 + ((index * 17) % 26)}px` }} />)}</div>
          <p className="recorder-caption">“{page.caption}”</p>
          <PageFooter>{page.footer}</PageFooter>
        </div>
      );
    case "Disk":
      return (
        <div className="page-art disk-art">
          <div className="disk-heading"><span>{page.subtitle}</span><h3>{page.title}</h3></div>
          <div className={`vinyl ${active ? "is-spinning" : ""}`}><div className="vinyl-grooves" /><div className="vinyl-label"><b>S</b><span>23</span></div><i /></div>
          <ol className="track-list">{page.tracks?.map((track, index) => <li key={track}><span>0{index + 1}</span>{track}<i>{index % 2 ? "3:14" : "2:23"}</i></li>)}</ol>
          <PageFooter>{page.footer}</PageFooter>
        </div>
      );
    case "Old Paper":
      return (
        <div className="page-art old-paper-art">
          <div className="paper-aging" />
          <h3>{page.title}</h3>
          <p className="vintage-letter">{page.letter}</p>
          <p className="vintage-signature">{page.signature}</p>
          <div className="wax-seal"><span>{page.seal}</span></div>
          <PageFooter>{page.footer}</PageFooter>
        </div>
      );
    case "Back Cover":
      return (
        <div className="page-art back-cover-art">
          <div className="back-cover-border" />
          <div className="monogram">{page.title}</div>
          <p>{page.subtitle}</p>
          <div className="postage-stamp"><span>{page.stamp}</span><HeartIcon filled /></div>
          <div className="cover-signature">{page.signature}</div>
          <PageFooter>{page.footer}</PageFooter>
        </div>
      );
    default:
      return null;
  }
}

export default function Scrapbook() {
  const { ref, inView } = useInView<HTMLElement>({ rootMargin: "100px", threshold: 0.05 });
  const [current, setCurrent] = useState(0);
  const [turning, setTurning] = useState<number | null>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const timerRef = useRef<number | null>(null);
  const pages = config.scrapbookPages;
  const total = pages.length;

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  const finishTurn = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setTurning(null), 900);
  };
  const next = () => {
    if (current >= total || turning !== null) return;
    setTurning(current);
    setCurrent((value) => value + 1);
    finishTurn();
  };
  const previous = () => {
    if (current <= 0 || turning !== null) return;
    setTurning(current - 1);
    setCurrent((value) => value - 1);
    finishTurn();
  };
  const pointerDown = (event: PointerEvent<HTMLDivElement>) => {
    gesture.current = { x: event.clientX, y: event.clientY };
  };
  const pointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!gesture.current) return;
    const dx = event.clientX - gesture.current.x;
    const dy = event.clientY - gesture.current.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next(); else previous();
    } else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX - rect.left > rect.width / 2) next(); else previous();
    }
    gesture.current = null;
  };

  return (
    <section id="section-5" className={`scrapbook-section ${inView ? "is-in-view" : "animations-paused"}`} ref={ref}>
      <div className="floating-book-photos" aria-hidden="true">
        {[2, 7, 10].map((photoIndex, index) => <div key={photoIndex} style={{ "--float-index": index } as CSSProperties}><SafeImage src={config.memories[photoIndex].imageUrl} alt="" /></div>)}
      </div>
      <SectionHeading dark eyebrow={config.ui.bookEyebrow as string} title={config.ui.bookHeading as string} description={config.ui.bookHint as string} />
      <div className="book-stage">
        <div
          className="book-scene"
          onPointerDown={pointerDown}
          onPointerUp={pointerUp}
          onPointerCancel={() => { gesture.current = null; }}
          onKeyDown={(event) => { if (event.key === "ArrowRight") next(); if (event.key === "ArrowLeft") previous(); }}
          tabIndex={0}
          role="group"
          aria-label={`Scrapbook page ${Math.min(current + 1, total)} of ${total}`}
        >
          <div className="book-left-underlay">
            <div className="book-index">
              {pages.map((page, index) => <div key={page.id} className={index === Math.min(current, total - 1) ? "is-current" : ""}><span>0{index + 1}</span><p>{page.type}</p><i /></div>)}
            </div>
            <div className="underlay-note"><HeartIcon filled /><span>{config.contactName} + {config.recipientName}</span></div>
          </div>
          <div className="book-endpaper"><HeartIcon filled /><p>{config.ui.endpaper as string}</p><span>{config.contactName}</span></div>
          <div className="page-stack">
            <AnimatePresence initial={false}>
              {pages.map((page, index) => {
                const flipped = index < current;
                const zIndex = turning === index ? 100 : flipped ? index + 1 : 20 + total - index;
                return (
                  <motion.div
                    className={`book-page ${flipped ? "is-flipped" : ""} ${turning === index ? "is-turning" : ""}`}
                    key={page.id}
                    style={{ zIndex }}
                    initial={false}
                    animate={{ rotateY: flipped ? -180 : 0 }}
                    transition={{ duration: 0.9, ease: [0.65, 0, 0.25, 1] }}
                  >
                    <div className="page-face page-front"><PageArtwork page={page} active={inView && index === Math.min(current, total - 1)} /><div className="page-turn-shadow" /></div>
                    <div className="page-face page-back">
                      <div className="back-page-pattern" />
                      <SafeImage src={config.memories[index].imageUrl} alt={config.memories[index].caption} />
                      <p>{config.memories[index].caption} {config.memories[index].emoji}</p>
                      <span>{config.memories[index].date}</span>
                      <div className="page-turn-shadow" />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
          <div className="spiral-rings" aria-hidden="true">{Array.from({ length: 11 }, (_, index) => <i key={index} />)}</div>
        </div>
      </div>
      <div className="book-controls">
        <button onClick={previous} disabled={current === 0 || turning !== null}>{config.ui.previous as string}</button>
        <span aria-live="polite"><b>{Math.min(current + 1, total)}</b> / {total}</span>
        <button onClick={next} disabled={current === total || turning !== null}>{config.ui.next as string}</button>
      </div>
    </section>
  );
}
