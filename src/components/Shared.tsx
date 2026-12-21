import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "../utils/cn";

export function SafeImage({ src, alt, className, style, grayscale = false }: {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  grayscale?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return (
    <div className={cn("safe-image", className, grayscale && "is-grayscale")} style={style}>
      {!failed ? (
        <img src={src} alt={alt} loading="lazy" draggable={false} onError={() => setFailed(true)} />
      ) : (
        <div className="image-fallback" role="img" aria-label={`${alt} — photo unavailable`}>
          <HeartIcon />
          <span className="fallback-lines" />
        </div>
      )}
    </div>
  );
}

export function Marquee({ items, variant = "pills", reverse = false, label }: {
  items: string[];
  variant?: "pills" | "vibes" | "gold";
  reverse?: boolean;
  label: string;
}) {
  const group = (hidden: boolean) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item, index) => (
        <span className="marquee-item" key={`${item}-${index}`}>
          {variant === "vibes" && <span className="vibe-dot" />}
          {item}
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn("marquee", `marquee-${variant}`, reverse && "is-reverse")} aria-label={label}>
      <div className="marquee-track">{group(false)}{group(true)}</div>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, description, dark = false, children }: {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className={cn("section-heading", dark && "is-dark")}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
      {children}
    </header>
  );
}

const iconProps = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24", "aria-hidden": true };
export const PlayIcon = () => <svg {...iconProps}><path d="m9 6 9 6-9 6Z" fill="currentColor" stroke="none" /></svg>;
export const PauseIcon = () => <svg {...iconProps}><path d="M9 6v12M15 6v12" strokeWidth="3" /></svg>;
export const ChevronIcon = ({ direction = "right" }: { direction?: "left" | "right" | "up" | "down" }) => <svg {...iconProps} style={{ transform: `rotate(${({ left: 90, right: -90, up: 180, down: 0 } as const)[direction]}deg)` }}><path d="m7 10 5 5 5-5" /></svg>;
export const CloseIcon = () => <svg {...iconProps}><path d="m6 6 12 12M18 6 6 18" /></svg>;
export const HeartIcon = ({ filled = false }: { filled?: boolean }) => <svg {...iconProps} fill={filled ? "currentColor" : "none"}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg>;
export const DownloadIcon = () => <svg {...iconProps}><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3" /></svg>;
export const UploadIcon = () => <svg {...iconProps}><path d="M12 16V4m0 0L8 8m4-4 4 4M5 14v6h14v-6" /></svg>;
export const SendIcon = () => <svg {...iconProps}><path d="m4 4 17 8-17 8 3-8-3-8Zm3 8h14" /></svg>;
export const ReplayIcon = () => <svg {...iconProps}><path d="M4 8V3m0 5h5M4.6 8a8 8 0 1 1-.4 7" /></svg>;
export const MusicIcon = () => <svg {...iconProps}><path d="M9 18V5l11-2v13M9 9l11-2" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></svg>;
export const SparkleIcon = () => <svg {...iconProps} fill="currentColor" stroke="none"><path d="M12 1c.7 6.5 4.5 10.3 11 11-6.5.7-10.3 4.5-11 11-.7-6.5-4.5-10.3-11-11 6.5-.7 10.3-4.5 11-11Z" /></svg>;
export const VolumeIcon = () => <svg {...iconProps}><path d="M5 9v6h4l5 4V5L9 9H5Zm12 0a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12" /></svg>;
