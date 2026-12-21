import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import ChatFinale from "./components/ChatFinale";
import CinematicIntro from "./components/CinematicIntro";
import CurtainGate from "./components/CurtainGate";
import { GreetingSection, MemoriesGallery } from "./components/EditorialSections";
import Lightbox from "./components/Lightbox";
import MusicPlayer, { type MusicPlayerHandle } from "./components/MusicPlayer";
import Scrapbook from "./components/Scrapbook";
import { Marquee } from "./components/Shared";
import Universe from "./components/Universe";
import config, { type Memory } from "./config";

export default function App() {
  const [entered, setEntered] = useState(config.skipCountdownDefault);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const musicRef = useRef<MusicPlayerHandle | null>(null);

  const enter = useCallback(() => setEntered(true), []);
  const closeLightbox = useCallback(() => setSelectedMemory(null), []);

  useEffect(() => {
    if (entered) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [entered]);

  useEffect(() => {
    if (!entered || !window.location.hash) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 750);
    return () => window.clearTimeout(timer);
  }, [entered]);

  return (
    <>
      <main id="main-scroll-container">
        <CinematicIntro active={entered} onStartMusic={() => musicRef.current?.play()} />
        <GreetingSection />
        <section id="section-3" className="compliment-section" aria-label="Compliments for Sweety">
          <Marquee items={config.complimentPills} label="Compliments for Sweety" />
        </section>
        <MemoriesGallery onOpen={setSelectedMemory} />
        <Scrapbook />
        <section id="section-6" className="vibe-section" aria-label="Sweety vibe tags">
          <Marquee items={config.vibeTags} variant="vibes" reverse label="Sweety vibe tags" />
        </section>
        <Universe onOpen={setSelectedMemory} />
        <ChatFinale />
      </main>

      <AnimatePresence>{entered && <MusicPlayer key="music-player" ref={musicRef} />}</AnimatePresence>
      <Lightbox memory={selectedMemory} onClose={closeLightbox} />
      <AnimatePresence>{!entered && <CurtainGate key="curtain-gate" onEnter={enter} />}</AnimatePresence>
    </>
  );
}
