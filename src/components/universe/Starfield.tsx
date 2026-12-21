import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";

interface Star {
  x: number;
  y: number;
  r: number;
  base: number;
  speed: number;
  phase: number;
}

interface Node {
  x: number;
  y: number;
  r: number;
}

export default function Starfield({
  className = "",
}: {
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { ref, inView } = useInView<HTMLDivElement>(0.02);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let nodes: Node[] = [];
    let t = 0;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const density = Math.min(220, Math.floor((w * h) / 5200));
      stars = Array.from({ length: density }).map(() => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.35,
        base: Math.random() * 0.5 + 0.25,
        speed: Math.random() * 0.02 + 0.006,
        phase: Math.random() * Math.PI * 2,
      }));

      nodes = Array.from({ length: 7 }).map(() => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.9,
        r: Math.random() * 1.6 + 0.9,
      }));
    };

    const draw = () => {
      if (!ctx) return;
      t += 1;
      ctx.clearRect(0, 0, w, h);

      // stars
      for (const s of stars) {
        const tw = s.base + Math.sin(t * s.speed * 8 + s.phase) * 0.4;
        ctx.globalAlpha = Math.max(0, Math.min(1, tw));
        ctx.fillStyle = "#eaf2ff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.05) {
          ctx.globalAlpha = Math.max(0, tw * 0.28);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // constellation lines
      ctx.globalAlpha = 0.16;
      ctx.strokeStyle = "#8fb6ff";
      ctx.lineWidth = 0.7;
      for (let i = 0; i < nodes.length - 1; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < Math.max(w, h) * 0.42) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 0.55;
      for (const n of nodes) {
        ctx.fillStyle = "#cfe0ff";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // slow drift
      for (const s of stars) {
        s.y -= s.speed * 0.35;
        if (s.y < -2) {
          s.y = h + 2;
          s.x = Math.random() * w;
        }
      }
      for (const n of nodes) {
        n.y -= 0.08;
        if (n.y < -4) n.y = h + 4;
      }
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };

    build();
    window.addEventListener("resize", build);

    if (inView) {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
    };
  }, [inView]);

  return (
    <div ref={ref} className={`absolute inset-0 ${className}`}>
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />
    </div>
  );
}
