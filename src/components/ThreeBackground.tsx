"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  pulseOffset: number;
}

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Mouse — updated directly (no lerp needed, fast response)
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Touch support
    const onTouchMove = (e: TouchEvent) => {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
    };
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    // ── Particles ──
    const COLORS = [
      "#2EE6D6","#2EE6D6","#2EE6D6","#2EE6D6",
      "#7A2FD8","#7A2FD8",
      "#FF6B35",
      "#ffffff","#ffffff","#ffffff",
    ];

    const COUNT = 140;
    const particles: Particle[] = [];

    const buildParticles = () => {
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        const z = Math.random();
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z,
          // Faster base speed
          vx: (Math.random() - 0.5) * 0.7 * (0.4 + z),
          vy: (Math.random() - 0.5) * 0.7 * (0.4 + z),
          radius: (Math.random() * 3 + 1.2) * (0.5 + z * 0.7),
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: 0.25 + Math.random() * 0.65,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    };
    buildParticles();

    const hexToRgb = (hex: string) => ({
      r: parseInt(hex.slice(1, 3), 16),
      g: parseInt(hex.slice(3, 5), 16),
      b: parseInt(hex.slice(5, 7), 16),
    });

    let frameId: number;
    let t = 0;
    const CONNECT_DIST = 150;

    // Repulsion radius around cursor — particles scatter faster
    const REPEL_RADIUS = 120;
    const REPEL_FORCE  = 0.55;  // strong, fast response
    const ATTRACT_RADIUS = 280;
    const ATTRACT_FORCE  = 0.018;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.015;

      // Dark trailing background
      ctx.fillStyle = "rgba(10, 10, 11, 0.22)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Mouse interaction — repel close, attract far
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < REPEL_RADIUS && dist > 0) {
          // Push away — fast scatter effect
          p.vx -= (dx / dist) * REPEL_FORCE * (1 - dist / REPEL_RADIUS);
          p.vy -= (dy / dist) * REPEL_FORCE * (1 - dist / REPEL_RADIUS);
        } else if (dist < ATTRACT_RADIUS && dist > 0) {
          // Gently pull closer
          p.vx += (dx / dist) * ATTRACT_FORCE * p.z;
          p.vy += (dy / dist) * ATTRACT_FORCE * p.z;
        }

        // Damping — settle quickly
        p.vx *= 0.96;
        p.vy *= 0.96;

        // Drift
        p.x += p.vx;
        p.y += p.vy;

        // Wrap edges
        if (p.x < -20) p.x = canvas.width  + 20;
        if (p.x > canvas.width  + 20) p.x = -20;
        if (p.y < -20) p.y = canvas.height + 20;
        if (p.y > canvas.height + 20) p.y = -20;

        // Pulse
        const pulse = Math.sin(t * 2 + p.pulseOffset) * 0.18;
        const alpha = Math.max(0.1, Math.min(1, p.alpha + pulse));

        // Glow aura
        if (p.color !== "#ffffff") {
          const { r, g, b } = hexToRgb(p.color);
          const glowR = p.radius * 5;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
          grad.addColorStop(0, `rgba(${r},${g},${b},${alpha * 0.55})`);
          grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color === "#ffffff"
          ? `rgba(255,255,255,0.7)`
          : p.color;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < CONNECT_DIST) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(46,230,214,${(1 - d / CONNECT_DIST) * 0.2})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // ── Rotating wireframe shapes ──
      ctx.globalAlpha = 0.09;

      // Teal ring — right
      const cx1 = canvas.width * 0.82;
      const cy1 = canvas.height * 0.3;
      const r1 = 120;
      ctx.strokeStyle = "#2EE6D6";
      ctx.lineWidth = 1;
      for (let i = 0; i < 8; i++) {
        const a  = (i / 8) * Math.PI * 2 + t * 0.3;
        const a2 = ((i + 1) / 8) * Math.PI * 2 + t * 0.3;
        ctx.beginPath();
        ctx.moveTo(cx1 + Math.cos(a) * r1, cy1 + Math.sin(a) * r1 * 0.42);
        ctx.lineTo(cx1 + Math.cos(a2) * r1, cy1 + Math.sin(a2) * r1 * 0.42);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx1, cy1);
        ctx.lineTo(cx1 + Math.cos(a) * r1, cy1 + Math.sin(a) * r1 * 0.42);
        ctx.stroke();
        // inner ring
        ctx.beginPath();
        ctx.moveTo(cx1 + Math.cos(a) * r1 * 0.48, cy1 + Math.sin(a) * r1 * 0.2);
        ctx.lineTo(cx1 + Math.cos(a2) * r1 * 0.48, cy1 + Math.sin(a2) * r1 * 0.2);
        ctx.stroke();
        // spoke to inner
        ctx.beginPath();
        ctx.moveTo(cx1 + Math.cos(a) * r1 * 0.48, cy1 + Math.sin(a) * r1 * 0.2);
        ctx.lineTo(cx1 + Math.cos(a) * r1, cy1 + Math.sin(a) * r1 * 0.42);
        ctx.stroke();
      }

      // Purple ring — left
      const cx2 = canvas.width * 0.15;
      const cy2 = canvas.height * 0.68;
      const r2 = 90;
      ctx.strokeStyle = "#7A2FD8";
      for (let i = 0; i < 6; i++) {
        const a  = (i / 6) * Math.PI * 2 - t * 0.22;
        const a2 = ((i + 1) / 6) * Math.PI * 2 - t * 0.22;
        ctx.beginPath();
        ctx.moveTo(cx2 + Math.cos(a) * r2, cy2 + Math.sin(a) * r2 * 0.42);
        ctx.lineTo(cx2 + Math.cos(a2) * r2, cy2 + Math.sin(a2) * r2 * 0.42);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx2, cy2);
        ctx.lineTo(cx2 + Math.cos(a) * r2, cy2 + Math.sin(a) * r2 * 0.42);
        ctx.stroke();
      }

      // Orange accent ring — bottom center
      const cx3 = canvas.width * 0.5;
      const cy3 = canvas.height * 0.85;
      const r3  = 65;
      ctx.strokeStyle = "#FF6B35";
      for (let i = 0; i < 5; i++) {
        const a  = (i / 5) * Math.PI * 2 + t * 0.18;
        const a2 = ((i + 1) / 5) * Math.PI * 2 + t * 0.18;
        ctx.beginPath();
        ctx.moveTo(cx3 + Math.cos(a) * r3, cy3 + Math.sin(a) * r3 * 0.42);
        ctx.lineTo(cx3 + Math.cos(a2) * r3, cy3 + Math.sin(a2) * r3 * 0.42);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx3, cy3);
        ctx.lineTo(cx3 + Math.cos(a) * r3, cy3 + Math.sin(a) * r3 * 0.42);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
        display: "block",
      }}
      aria-hidden="true"
    />
  );
}
