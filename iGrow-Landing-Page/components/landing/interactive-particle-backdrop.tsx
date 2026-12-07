"use client";

import { useEffect, useRef } from "react";

type Variant = "brace" | "circles";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ox: number;
  oy: number;
  oz: number;
  group: number;
  lx: number;
  ly: number;
  rx: number;
  ry: number;
};

const NAVY = "rgba(0, 0, 128, ";

export function InteractiveParticleBackdrop({
  className = "",
  variant = "brace",
}: {
  className?: string;
  variant?: Variant;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const particles: Particle[] = [];
    const maxParticles = variant === "brace" ? 2200 : 2400;
    const mouse = { x: 0, y: 0, active: false };

    let width = 0;
    let height = 0;
    let centerX = 0;
    let centerY = 0;
    let dpr = 1;
    let rotation = 0;
    let rafId = 0;
    let shapeMorph = 0;
    let rect = wrap.getBoundingClientRect();

    const sampleHeartPoints = () => {
      const points: Array<{ x: number; y: number; z: number }> = [];
      const target = Math.max(maxParticles, 2200);
      let tries = 0;

      // Filled implicit-heart sampler for a more organic "real" look.
      while (points.length < target && tries < target * 30) {
        tries += 1;
        const x = (Math.random() * 2 - 1) * 1.22;
        const y = (Math.random() * 2 - 1) * 1.15;

        // Implicit heart equation:
        // (x^2 + y^2 - 1)^3 - x^2*y^3 <= 0
        const a = x * x + y * y - 1;
        const heartEq = a * a * a - x * x * y * y * y;
        if (heartEq > 0) continue;

        // Add slight edge weighting + soft depth for realistic body.
        const edgeWeight = Math.min(1, Math.abs(heartEq) * 7.5);
        const keep = 0.35 + (1 - edgeWeight) * 0.65;
        if (Math.random() > keep) continue;

        points.push({
          x: x * 0.88,
          y: -y * 0.84 + 0.04,
          z: (Math.random() - 0.5) * 0.3,
        });
      }

      return points;
    };

    const setupParticles = () => {
      particles.length = 0;

      if (variant === "brace") {
        const points = sampleHeartPoints();
        const used = Math.min(maxParticles, points.length);
        for (let i = 0; i < used; i += 1) {
          const p = points[(i * 7) % points.length];
          const a = Math.random() * Math.PI * 2;
          const r = Math.sqrt(Math.random()) * 1.1;
          particles.push({
            x: centerX,
            y: centerY,
            vx: 0,
            vy: 0,
            ox: p.x,
            oy: p.y,
            oz: p.z,
            group: -1,
            lx: 0,
            ly: 0,
            rx: Math.cos(a) * r,
            ry: Math.sin(a) * r,
          });
        }
      } else {
        const clusterCenters = [
          { x: -0.55, y: -0.25 },
          { x: 0.55, y: -0.25 },
          { x: -0.55, y: 0.25 },
          { x: 0.55, y: 0.25 },
        ];
        const perGroup = Math.floor(maxParticles / 4);
        const radius = 0.34;

        for (let g = 0; g < 4; g += 1) {
          for (let i = 0; i < perGroup; i += 1) {
            const angle = Math.random() * Math.PI * 2;
            const ring = Math.sqrt(Math.random()) * radius;
            const lx = Math.cos(angle) * ring;
            const ly = Math.sin(angle) * ring;
            const c = clusterCenters[g];
            const a = Math.random() * Math.PI * 2;
            const r = Math.sqrt(Math.random()) * 1.1;
            particles.push({
              x: centerX,
              y: centerY,
              vx: 0,
              vy: 0,
              ox: c.x + lx,
              oy: c.y + ly,
              oz: (Math.random() - 0.5) * 0.5,
              group: g,
              lx,
              ly,
              rx: Math.cos(a) * r,
              ry: Math.sin(a) * r,
            });
          }
        }
      }
    };

    const updateRect = () => {
      rect = wrap.getBoundingClientRect();
    };

    const resize = () => {
      width = wrap.clientWidth;
      height = wrap.clientHeight;
      centerX = width * 0.5;
      centerY = height * 0.5;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      updateRect();
      setupParticles();
    };

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouse.active =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const animate = () => {
      rotation += variant === "brace" ? 0 : 0.0016;
      shapeMorph += ((mouse.active ? 1 : 0) - shapeMorph) * 0.09;

      ctx.clearRect(0, 0, width, height);
      const baseScale =
        variant === "brace"
          ? Math.min(width, height) * 0.42
          : Math.max(width, height) * 0.95;
      const cos = Math.cos(rotation);
      const sin = Math.sin(rotation);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        let bx = p.ox;
        let by = p.oy;
        const bz = p.oz;

        if (variant === "brace") {
          bx = p.rx * (1 - shapeMorph) + p.ox * shapeMorph;
          by = p.ry * (1 - shapeMorph) + p.oy * shapeMorph;
        } else if (variant === "circles" && p.group >= 0) {
          bx = p.rx * (1 - shapeMorph) + p.ox * shapeMorph;
          by = p.ry * (1 - shapeMorph) + p.oy * shapeMorph;
        }

        const rx = variant === "brace" ? bx : bx * cos - bz * sin;
        const rz = variant === "brace" ? 0 : bx * sin + bz * cos;
        const perspective = variant === "brace" ? 1 : 1 / (1.6 - rz * 0.65);

        const tx = centerX + rx * baseScale * perspective;
        const ty = centerY + by * baseScale * perspective;

        const pullX = tx - p.x;
        const pullY = ty - p.y;
        p.vx += pullX * 0.02;
        p.vy += pullY * 0.02;

        p.vx *= 0.9;
        p.vy *= 0.9;
        p.x += p.vx;
        p.y += p.vy;

        const alpha = Math.max(0.28, Math.min(0.95, perspective * 0.95));
        const size = Math.max(1.0, Math.min(2.5, perspective * 2.2));
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.shadowColor = "rgba(0, 0, 128, 0.85)";
        ctx.shadowBlur = 11;
        ctx.fillStyle = `${NAVY}${alpha})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    resize();
    rafId = window.requestAnimationFrame(animate);

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateRect, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [variant]);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}

