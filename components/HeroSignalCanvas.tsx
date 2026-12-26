'use client';

import React, { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
}

/**
 * Interactive vector dot field in Carbon & Acid Lime.
 * Lightweight 60fps canvas reacting subtly to pointer velocity; static under reduced motion.
 */
export function HeroSignalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let nodes: NodePoint[] = [];
    const spacing = 56;
    const pointer = { x: -999, y: -999, tx: -999, ty: -999, radius: 190 };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const wave = reduced ? 0 : Math.sin(t * 0.0012 + n.ox * 0.008 + n.oy * 0.006) * 2.2;

        if (!reduced && finePointer) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointer.radius && dist > 0.1) {
            const force = (1 - dist / pointer.radius) * 10;
            const ang = Math.atan2(dy, dx);
            n.vx += Math.cos(ang) * force * 0.12;
            n.vy += Math.sin(ang) * force * 0.12;
          }
          n.vx += (n.ox - n.x) * 0.055;
          n.vy += (n.oy + wave - n.y) * 0.055;
          n.vx *= 0.82;
          n.vy *= 0.82;
          n.x += n.vx;
          n.y += n.vy;

          const active = dist < pointer.radius * 0.85;
          if (active) {
            const strength = 1 - dist / (pointer.radius * 0.85);
            ctx.fillStyle = `rgba(200, 241, 105, ${0.28 + strength * 0.65})`;
            const sz = 2 + strength * 2.6;
            ctx.fillRect(n.x - sz / 2, n.y - sz / 2, sz, sz);
            continue;
          }
        }

        ctx.fillStyle = 'rgba(155, 161, 155, 0.22)';
        ctx.fillRect(n.ox - 1, n.oy + wave - 1, 2, 2);
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const x = c * spacing + spacing * 0.5;
          const y = r * spacing + spacing * 0.5;
          nodes.push({ x, y, ox: x, oy: y, vx: 0, vy: 0 });
        }
      }
      drawFrame(0);
    };

    const loop = (time: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;
      drawFrame(time);
      rafId = window.requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
    };

    const onLeave = () => {
      pointer.tx = -999;
      pointer.ty = -999;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (finePointer) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('mouseleave', onLeave);
    }

    if (!reduced) {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
