import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import config from "../config";
import { ChevronIcon, PauseIcon, PlayIcon, UploadIcon } from "./Shared";

export interface MusicPlayerHandle {
  play: () => void;
  pause: () => void;
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

const MusicPlayer = forwardRef<MusicPlayerHandle>(function MusicPlayer(_, ref) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const localUrlRef = useRef<string | null>(null);
  const shouldPlayRef = useRef(false);
  const [source, setSource] = useState(config.audio.fallbackUrl);
  const sourceRef = useRef(source);
  sourceRef.current = source;
  const [usingFallback, setUsingFallback] = useState(true);
  const [trackName, setTrackName] = useState(config.audio.title);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(() => typeof window === "undefined" || window.innerWidth > 700);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const attemptPlay = () => {
    shouldPlayRef.current = true;
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  useImperativeHandle(ref, () => ({
    play: attemptPlay,
    pause: () => {
      shouldPlayRef.current = false;
      audioRef.current?.pause();
      setPlaying(false);
    },
  }));

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
    setCurrentTime(0);
    setDuration(0);
    if (shouldPlayRef.current) attemptPlay();
  }, [source]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(config.audio.url, { method: "HEAD", signal: controller.signal })
      .then((response) => {
        const contentType = response.headers.get("content-type") ?? "";
        const isAudio = contentType.startsWith("audio/") || contentType.includes("application/octet-stream");
        if (response.ok && isAudio && sourceRef.current === config.audio.fallbackUrl) {
          setUsingFallback(false);
          setSource(config.audio.url);
        }
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  useEffect(() => () => {
    if (localUrlRef.current) URL.revokeObjectURL(localUrlRef.current);
  }, []);

  const toggle = () => {
    if (playing) {
      shouldPlayRef.current = false;
      audioRef.current?.pause();
      setPlaying(false);
    } else {
      attemptPlay();
    }
  };

  const handleError = () => {
    if (!usingFallback && source === config.audio.url) {
      setUsingFallback(true);
      setSource(config.audio.fallbackUrl);
    } else {
      setPlaying(false);
    }
  };

  const loadLocalFile = (file?: File) => {
    if (!file) return;
    if (localUrlRef.current) URL.revokeObjectURL(localUrlRef.current);
    const url = URL.createObjectURL(file);
    localUrlRef.current = url;
    setUsingFallback(true);
    setTrackName(file.name.replace(/\.[^/.]+$/, ""));
    setSource(url);
    shouldPlayRef.current = true;
    window.setTimeout(attemptPlay, 0);
  };

  const seek = (value: number) => {
    if (!audioRef.current || !Number.isFinite(duration)) return;
    audioRef.current.currentTime = value;
    setCurrentTime(value);
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <motion.aside
      className={`music-player ${expanded ? "is-expanded" : "is-collapsed"}`}
      initial={{ y: 90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.45, type: "spring", stiffness: 180, damping: 22 }}
      aria-label={config.audio.subtitle}
    >
      <audio
        ref={audioRef}
        src={source}
        preload="metadata"
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onError={handleError}
      />
      <div className="player-topline">
        <div className={`album-art ${playing ? "is-playing" : ""}`}>
          <img src={config.audio.coverImage} alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} />
          <span className="album-hole" />
        </div>
        <div className="track-copy">
          <strong title={trackName}>{trackName}</strong>
          <span>{config.audio.subtitle}</span>
        </div>
        <button className="player-icon play-toggle" onClick={toggle} aria-label={playing ? config.ui.pause as string : config.ui.play as string}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button
          className="player-icon collapse-toggle"
          onClick={() => setExpanded((value) => !value)}
          aria-label={expanded ? config.ui.playerCollapse as string : config.ui.playerExpand as string}
          aria-expanded={expanded}
        >
          <motion.span animate={{ rotate: expanded ? 0 : 180 }}><ChevronIcon direction="down" /></motion.span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            className="player-details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="scrub-row">
              <span>{formatTime(currentTime)}</span>
              <div className="scrub-wrap" style={{ "--progress": `${progress}%` } as React.CSSProperties}>
                <div className="scrub-rail"><i /></div>
                <input
                  aria-label="Song position"
                  type="range"
                  min="0"
                  max={Number.isFinite(duration) && duration > 0 ? duration : 0}
                  step="0.01"
                  value={Math.min(currentTime, duration || 0)}
                  onChange={(event) => seek(Number(event.target.value))}
                />
              </div>
              <span>{formatTime(duration)}</span>
            </div>
            <div className="player-actions">
              <span className={`sound-bars ${playing ? "is-active" : ""}`} aria-hidden="true"><i /><i /><i /><i /></span>
              <button className="upload-button" onClick={() => fileRef.current?.click()}>
                <UploadIcon /> <span>{config.ui.localAudio as string}</span>
              </button>
              <input ref={fileRef} className="sr-only" type="file" accept="audio/*" onChange={(event) => { loadLocalFile(event.target.files?.[0]); event.target.value = ""; }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  );
});

export default MusicPlayer;
