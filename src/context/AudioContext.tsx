import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import config from "@/config";

export interface AudioState {
  playing: boolean;
  currentTime: number;
  duration: number;
  ready: boolean;
  /** Set when the user has interacted (so autoplay is allowed) */
  unlocked: boolean;
}

export interface AudioApi extends AudioState {
  toggle: () => void;
  play: () => void;
  pause: () => void;
  seek: (ratio: number) => void;
  loadLocalFile: (file: File) => void;
  sourceUrl: string;
  coverImage: string;
}

const AudioCtx = createContext<AudioApi | null>(null);

export function useAudioApi(): AudioApi {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error("useAudioApi must be used inside <AudioProvider>");
  return ctx;
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string>(config.audio.url);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  // Create the audio element once, imperatively, so we control autoplay rules.
  useEffect(() => {
    const el = new Audio();
    el.preload = "metadata";
    el.loop = true;
    el.volume = 0.75;
    el.crossOrigin = "anonymous";
    audioRef.current = el;

    const onTime = () => setCurrentTime(el.currentTime);
    const onDur = () => {
      setDuration(Number.isFinite(el.duration) ? el.duration : 0);
      setReady(true);
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnd = () => setPlaying(false);
    const onError = () => {
      setReady(true);
      setPlaying(false);
    };

    el.addEventListener("timeupdate", onTime);
    el.addEventListener("loadedmetadata", onDur);
    el.addEventListener("durationchange", onDur);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("ended", onEnd);
    el.addEventListener("error", onError);

    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("loadedmetadata", onDur);
      el.removeEventListener("durationchange", onDur);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("ended", onEnd);
      el.removeEventListener("error", onError);
      el.pause();
      el.src = "";
      audioRef.current = null;
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
    };
  }, []);

  // Reload the element whenever the source changes.
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    setCurrentTime(0);
    setDuration(0);
    el.load();
  }, [sourceUrl]);

  const play = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    setUnlocked(true);
    el.play().catch(() => {
      // Autoplay blocked — user can press play manually.
      setPlaying(false);
    });
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) play();
    else pause();
  }, [play, pause]);

  const seek = useCallback((ratio: number) => {
    const el = audioRef.current;
    if (!el) return;
    const d = Number.isFinite(el.duration) ? el.duration : 0;
    if (!d) return;
    el.currentTime = Math.max(0, Math.min(1, ratio)) * d;
    setCurrentTime(el.currentTime);
  }, []);

  const loadLocalFile = useCallback((file: File) => {
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setSourceUrl(url);
    window.setTimeout(() => {
      audioRef.current?.play().catch(() => undefined);
    }, 60);
  }, []);

  const value = useMemo<AudioApi>(
    () => ({
      playing,
      currentTime,
      duration,
      ready,
      unlocked,
      toggle,
      play,
      pause,
      seek,
      loadLocalFile,
      sourceUrl,
      coverImage: config.audio.coverImage,
    }),
    [
      playing,
      currentTime,
      duration,
      ready,
      unlocked,
      toggle,
      play,
      pause,
      seek,
      loadLocalFile,
      sourceUrl,
    ],
  );

  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}
