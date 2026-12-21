import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
  kind: "ember" | "spark";
}

interface Shard {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  life: number;
  maxLife: number;
  w: number;
  h: number;
  /** normalized position of the "22" glyph pixel */
  sx: number;
  sy: number;
  burn: number;
}

/**
 * A canvas-driven fire + ember disintegration of a numeric glyph.
 *
 * The glyph is rasterised offscreen; every non-transparent pixel becomes a
 * "shard" that is ignited at the bottom and floats upward like embers while
 * fading out. Layered flame shapes + ember particles complete the illusion.
 */
export default function FireBurnCanvas({
  text,
  onComplete,
  active,
  className = "",
}: {
  text: string;
  onComplete?: () => void;
  active: boolean;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const completedRef = useRef(false);
  const { ref: wrapRef, inView } = useInView<HTMLDivElement>(0.1);

  useEffect(() => {
    if (!active || !inView) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = canvas.clientWidth || 300;
    const cssH = canvas.clientHeight || 200;
    canvas.width = Math.floor(cssW * dpr);
    canvas.height = Math.floor(cssH * dpr);
    ctx.scale(dpr, dpr);

    /* ---------- rasterise the glyph ---------- */
    const fontSize = Math.min(cssH * 0.86, cssW * 0.42);
    const off = document.createElement("canvas");
    off.width = Math.floor(cssW * dpr);
    off.height = Math.floor(cssH * dpr);
    const octx = off.getContext("2d");
    if (!octx) return;
    octx.scale(dpr, dpr);
    octx.fillStyle = "#fff";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.font = `700 ${fontSize}px "Playfair Display", Georgia, serif`;
    octx.fillText(text, cssW / 2, cssH / 2 + fontSize * 0.03);

    const { data } = octx.getImageData(0, 0, off.width, off.height);
    const shards: Shard[] = [];
    const step = 3; // sample every 3 device px
    for (let y = 0; y < off.height; y += step) {
      for (let x = 0; x < off.width; x += step) {
        const idx = (y * off.width + x) * 4;
        if (data[idx + 3] > 140) {
          shards.push({
            x: x / dpr,
            y: y / dpr,
            vx: 0,
            vy: 0,
            rot: 0,
            vrot: 0,
            life: 0,
            maxLife: 0,
            w: step / dpr + 0.6,
            h: step / dpr + 0.6,
            sx: x / off.width,
            sy: y / off.height,
            burn: 0,
          });
        }
      }
    }

    const total = shards.length;
    // ignition order: bottom -> top
    shards.sort((a, b) => b.y - a.y);
    shards.forEach((s, i) => {
      const t = i / Math.max(1, total - 1);
      s.maxLife = 620 + Math.random() * 520;
      s.life = -t * 900 - Math.random() * 180; // staggered ignition delay
    });

    const particles: Particle[] = [];
    let start = performance.now();
    let last = start;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const spawnEmber = (x: number, y: number) => {
      particles.push({
        x,
        y,
        vx: rand(-0.5, 0.5),
        vy: rand(-2.1, -0.6),
        life: 0,
        maxLife: rand(700, 1500),
        size: rand(0.8, 2.4),
        hue: rand(18, 44),
        kind: Math.random() > 0.35 ? "ember" : "spark",
      });
    };

    const drawFlame = (
      x: number,
      y: number,
      w: number,
      h: number,
      life: number,
    ) => {
      const t = Math.max(0, Math.min(1, life));
      const a = t * 0.9;
      const sway = Math.sin((start + life * 0.012) * 0.006) * w * 0.22;
      const grad = ctx!.createRadialGradient(
        x + sway,
        y - h * 0.32,
        h * 0.06,
        x + sway,
        y - h * 0.28,
        h * 0.62,
      );
      grad.addColorStop(0, `rgba(255,247,214,${a})`);
      grad.addColorStop(0.22, `rgba(255,201,96,${a * 0.94})`);
      grad.addColorStop(0.55, `rgba(240,124,32,${a * 0.7})`);
      grad.addColorStop(1, "rgba(120,30,10,0)");
      ctx!.fillStyle = grad;
      ctx!.beginPath();
      ctx!.moveTo(x - w * 0.5, y);
      ctx!.quadraticCurveTo(
        x - w * 0.36 + sway,
        y - h * 0.55,
        x + sway * 1.2,
        y - h,
      );
      ctx!.quadraticCurveTo(x + w * 0.36 + sway, y - h * 0.55, x + w * 0.5, y);
      ctx!.closePath();
      ctx!.fill();
    };

    const frame = (now: number) => {
      const dt = Math.min(34, now - last);
      last = now;
      const elapsed = now - start;
      ctx.clearRect(0, 0, cssW, cssH);

      // ambient heat glow
      const glowT = Math.min(1, elapsed / 900);
      const gg = ctx.createRadialGradient(
        cssW / 2,
        cssH * 0.72,
        4,
        cssW / 2,
        cssH * 0.72,
        cssW * 0.7,
      );
      gg.addColorStop(0, `rgba(255,140,40,${0.3 * glowT})`);
      gg.addColorStop(1, "rgba(255,120,30,0)");
      ctx.fillStyle = gg;
      ctx.fillRect(0, 0, cssW, cssH);

      // flames along the bottom of the glyph
      const flameCount = 14;
      for (let i = 0; i < flameCount; i++) {
        const fx =
          cssW * 0.14 +
          (cssW * 0.72 * i) / (flameCount - 1) +
          Math.sin(i * 1.7 + elapsed * 0.004) * 6;
        const fh =
          cssH * (0.16 + 0.16 * Math.abs(Math.sin(i * 0.9 + elapsed * 0.005)));
        const fl = 1 - Math.min(1, Math.abs(elapsed - i * 40) / 1500);
        if (fl <= 0) continue;
        drawFlame(fx, cssH * 0.86, cssW * 0.11, fh, fl);
      }

      // shards
      for (const s of shards) {
        s.life += dt;
        if (s.life < 0) continue;
        const p = s.life / s.maxLife;
        if (p >= 1) continue;

        // burn-in acceleration upward
        const accel = -0.0022 * dt * (1 - p * 0.4);
        s.vy += accel;
        s.vx += (Math.random() - 0.5) * 0.035 * dt;
        s.vy += (Math.random() - 0.5) * 0.012 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rot += s.vrot * dt;
        s.burn = Math.min(1, s.burn + dt / 420);

        const alpha = (1 - p) * (1 - p * 0.15);
        const heat = Math.min(1, s.burn * 1.4);
        const r = Math.round(255 * (1 - heat * 0.1));
        const g = Math.round(255 - heat * 130);
        const b = Math.round(255 - heat * 225);

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(-s.w / 2, -s.h / 2, s.w, s.h);
        ctx.restore();

        if (Math.random() < 0.07) spawnEmber(s.x, s.y);
      }

      // ember / spark particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        const t = p.life / p.maxLife;
        if (t >= 1) {
          particles.splice(i, 1);
          continue;
        }
        p.vy += (p.kind === "spark" ? -0.012 : -0.0025) * dt;
        p.vx += Math.sin(p.life * 0.02 + i) * 0.012 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const alpha = (1 - t) * (p.kind === "spark" ? 0.95 : 0.8);
        if (p.kind === "spark") {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = `hsl(${p.hue + 20}, 100%, 78%)`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const g2 = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 5);
          g2.addColorStop(0, `hsla(${p.hue}, 100%, 70%, ${alpha})`);
          g2.addColorStop(1, `hsla(${p.hue}, 100%, 50%, 0)`);
          ctx.fillStyle = g2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      if (elapsed > 200 && particles.length < 120 && Math.random() < 0.5) {
        spawnEmber(
          cssW * 0.2 + Math.random() * cssW * 0.6,
          cssH * (0.6 + Math.random() * 0.25),
        );
      }

      if (!completedRef.current && elapsed > 1650) {
        completedRef.current = true;
        onComplete?.();
      }

      rafRef.current = requestAnimationFrame(frame);
    };

    rafRef.current = requestAnimationFrame(frame);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, text, inView]);

  return (
    <div ref={wrapRef} className="h-full w-full">
      <canvas
        ref={canvasRef}
        className={className}
        style={{ width: "100%", height: "100%" }}
        aria-hidden="true"
      />
    </div>
  );
}
