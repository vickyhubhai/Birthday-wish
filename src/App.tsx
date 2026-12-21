import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import config from "@/config";
import { AudioProvider } from "@/context/AudioContext";
import CurtainGate from "@/components/curtain/CurtainGate";
import HeroSection from "@/components/hero/HeroSection";
import MiniMusicPlayer from "@/components/player/MiniMusicPlayer";
import GreetingSection from "@/components/greeting/GreetingSection";
import ComplimentStrip, { VibeTagStrip } from "@/components/marquee/ComplimentStrip";
import MemoriesSection from "@/components/memories/MemoriesSection";
import FlipbookSection from "@/components/flipbook/FlipbookSection";
import UniverseSection from "@/components/universe/UniverseSection";
import ChatSection from "@/components/imessage/ChatSection";
import Lightbox from "@/components/lightbox/Lightbox";
import type { Memory } from "@/config";

export default function App() {
  const [showCurtain, setShowCurtain] = useState(!config.skipCountdownDefault);
  const [memory, setMemory] = useState<Memory | null>(null);

  /* Unlock scrolling when the curtain is dismissed */
  useEffect(() => {
    document.body.style.overflow = showCurtain ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showCurtain]);

  const openLightbox = (m: Memory) => setMemory(m);

  return (
    <AudioProvider>
      <div className="relative w-full overflow-x-clip bg-[#040508]">
        <AnimatePresence>
          {showCurtain && (
            <CurtainGate onPreview={() => setShowCurtain(false)} />
          )}
        </AnimatePresence>

        <main className="relative w-full">
          {/* SECTION 1 — cinematic intro + age reveal */}
          <HeroSection />

          {/* SECTION 2 — date highlight + editorial greeting + filmstrip */}
          <GreetingSection />

          {/* SECTION 3 — compliment marquee */}
          <ComplimentStrip />

          {/* SECTION 4 — memories gallery (12 polaroids + butterflies) */}
          <MemoriesSection onOpen={openLightbox} />

          {/* SECTION 5 — 3D spiral sketchbook flipbook */}
          <FlipbookSection />

          {/* SECTION 6 — vibe tag strip (opposite direction) */}
          <VibeTagStrip />

          {/* SECTION 7 — starry constellation memory universe */}
          <UniverseSection onOpen={openLightbox} />

          {/* SECTION 8 — iMessage finale */}
          <ChatSection />
        </main>

        {/* Persistent mini music player */}
        <MiniMusicPlayer />

        {/* Shared 3D tilt lightbox */}
        <Lightbox memory={memory} onClose={() => setMemory(null)} />
      </div>
    </AudioProvider>
  );
}
