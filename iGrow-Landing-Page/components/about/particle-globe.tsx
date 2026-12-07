"use client";

import { useEffect, useRef } from "react";

type Particle = {
  baseX: number;
  baseY: number;
  baseZ: number;
  offsetX: number;
  offsetY: number;
  offsetZ: number;
  velX: number;
  velY: number;
  velZ: number;
};

type MouseState = {
  x: number;
  y: number;
  active: boolean;
};

export function ParticleGlobe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const mouse: MouseState = { x: 0, y: 0, active: false };
    const particles: Particle[] = [];
    const particleCount = 440;
    let sphereRadius = 220;
    let fov = 500;
    let perspectiveBase = 700;
    const repelRadius = 190;

    let width = 0;
    let height = 0;
    let centerX = 0;
    let centerY = 0;
    let rotation = 0;
    let rafId = 0;

    const setupParticles = () => {
      particles.length = 0;
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      for (let i = 0; i < particleCount; i += 1) {
        const y = 1 - (i / (particleCount - 1)) * 2;
        const ringRadius = Math.sqrt(1 - y * y);
        const theta = i * goldenAngle;

        particles.push({
          baseX: Math.cos(theta) * ringRadius * sphereRadius,
          baseY: y * sphereRadius,
          baseZ: Math.sin(theta) * ringRadius * sphereRadius,
          offsetX: 0,
          offsetY: 0,
          offsetZ: 0,
          velX: 0,
          velY: 0,
          velZ: 0,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      centerX = width * 0.5;
      centerY = height * 0.5;
      sphereRadius = width * 0.72;
      perspectiveBase = sphereRadius * 2.8;
      fov = sphereRadius * 1.2;
      setupParticles();

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const animate = () => {
      rotation += 0.0025;
      ctx.clearRect(0, 0, width, height);

      const cosY = Math.cos(rotation);
      const sinY = Math.sin(rotation);
      const tilt = 0.25;
      const cosX = Math.cos(tilt);
      const sinX = Math.sin(tilt);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        // Spring dynamics to return each particle to its home position.
        p.velX += -p.offsetX * 0.011;
        p.velY += -p.offsetY * 0.011;
        p.velZ += -p.offsetZ * 0.011;

        p.velX *= 0.92;
        p.velY *= 0.92;
        p.velZ *= 0.92;

        p.offsetX += p.velX;
        p.offsetY += p.velY;
        p.offsetZ += p.velZ;

        const x = p.baseX + p.offsetX;
        const y = p.baseY + p.offsetY;
        const z = p.baseZ + p.offsetZ;

        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;

        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        const perspective = fov / (perspectiveBase - z2);
        const screenX = centerX + x1 * perspective;
        const screenY = centerY + y2 * perspective;

        if (mouse.active) {
          const dx = screenX - mouse.x;
          const dy = screenY - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < repelRadius) {
            const strength = (1 - distance / repelRadius) * 1.6;
            // Push in screen-space direction, mapped back into local velocity.
            p.velX += (dx / Math.max(distance, 0.001)) * strength;
            p.velY += (dy / Math.max(distance, 0.001)) * strength;
            p.velZ += strength * 0.26;
          }
        }

        if (z2 > -sphereRadius * 1.25) {
          const alpha = Math.max(0.3, Math.min(0.95, perspective * 0.9));
          const size = Math.max(0.95, Math.min(2.3, perspective * 2.05));
          ctx.beginPath();
          ctx.arc(screenX, screenY, size, 0, Math.PI * 2);
          ctx.shadowColor = "rgba(0, 0, 128, 0.85)";
          ctx.shadowBlur = 12;
          ctx.fillStyle = `rgba(0, 0, 128, ${alpha})`;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    resize();
    rafId = window.requestAnimationFrame(animate);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

