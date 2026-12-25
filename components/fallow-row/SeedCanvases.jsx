'use client';

import { useEffect, useRef } from 'react';
import styles from './FallowRow.module.css';

function isReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function TilledSoilCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const reduced = isReducedMotion();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, width, height);
      const colStep = 34;
      const rowStep = 22;
      const cols = Math.ceil(width / colStep) + 2;
      const rows = Math.ceil(height / rowStep) + 2;

      ctx.lineWidth = 1.25;
      ctx.lineCap = 'butt';

      let idx = 0;
      for (let r = 0; r < rows; r++) {
        const baseY = r * rowStep;
        for (let c = 0; c < cols; c++) {
          const baseX = c * colStep + (r % 2 === 0 ? 0 : colStep * 0.5);
          const wave = Math.sin(t * 0.7 + idx * 0.19) * 5.5;
          const driftY = Math.cos(t * 0.45 + idx * 0.13) * 2.2;
          const alpha = 0.05 + 0.14 * (0.5 + 0.5 * Math.sin(t * 0.6 + idx * 0.31));
          const len = 10 + 6 * (0.5 + 0.5 * Math.sin(idx * 0.7 + t * 0.3));
          const angle = -0.18 + Math.sin(t * 0.35 + idx * 0.07) * 0.08;

          const cx = baseX + wave;
          const cy = baseY + driftY;
          const dx = Math.cos(angle) * len * 0.5;
          const dy = Math.sin(angle) * len * 0.5;

          ctx.strokeStyle = `rgba(239, 73, 60, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(cx - dx, cy - dy);
          ctx.lineTo(cx + dx, cy + dy);
          ctx.stroke();

          idx++;
        }
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (reduced) {
      draw(0);
    } else {
      const start = performance.now();
      const loop = (now) => {
        draw((now - start) * 0.001);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.heroCanvas} aria-hidden="true" />;
}

export function VarietyPlateCanvas({ plateStyle = 'solanum', code = 'FR-01', variant = 'card' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawPlate = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 300;
      const h = canvas.clientHeight || 400;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Paper ground
      ctx.fillStyle = '#fffdf8';
      ctx.fillRect(0, 0, w, h);

      const pad = Math.round(w * 0.08);
      const cx = w * 0.5;
      const cy = h * 0.5;

      // Registration hairline box & corner ticks
      ctx.strokeStyle = 'rgba(23, 23, 23, 0.16)';
      ctx.lineWidth = 1;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      // Crosshair center tick
      ctx.strokeStyle = 'rgba(23, 23, 23, 0.25)';
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy);
      ctx.lineTo(cx + 8, cy);
      ctx.moveTo(cx, cy - 8);
      ctx.lineTo(cx, cy + 8);
      ctx.stroke();

      // Plate specimen artwork
      ctx.strokeStyle = '#171717';
      ctx.lineWidth = variant === 'artifact' ? 1.8 : 1.5;

      if (plateStyle === 'solanum') {
        // Heirloom ribbed tomato cross-section + seed chambers
        const r = w * 0.26;
        ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
          const a = (i / 64) * Math.PI * 2;
          const lobe = 1 + 0.08 * Math.cos(a * 6);
          const x = cx + Math.cos(a) * r * lobe;
          const y = cy + Math.sin(a) * r * lobe;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();

        // Inner locules in red
        ctx.strokeStyle = '#ef493c';
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2 + 0.2;
          const lx = cx + Math.cos(a) * r * 0.45;
          const ly = cy + Math.sin(a) * r * 0.45;
          ctx.beginPath();
          ctx.ellipse(lx, ly, r * 0.16, r * 0.09, a, 0, Math.PI * 2);
          ctx.stroke();
        }
        // Calyx stem
        ctx.strokeStyle = '#171717';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 1.05);
        ctx.lineTo(cx, cy - r * 1.38);
        ctx.stroke();
      } else if (plateStyle === 'flint') {
        // Corn ear rows
        const earW = w * 0.22;
        const earH = h * 0.48;
        ctx.strokeRect(cx - earW * 0.5, cy - earH * 0.5, earW, earH);
        const rows = 9;
        const cols = 4;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const kx = cx - earW * 0.5 + (c + 0.5) * (earW / cols);
            const ky = cy - earH * 0.5 + (r + 0.5) * (earH / rows);
            ctx.fillStyle = (r + c) % 3 === 0 ? '#ef493c' : '#171717';
            ctx.fillRect(kx - 4, ky - 4, 8, 8);
          }
        }
      } else if (plateStyle === 'beet') {
        // Concentric beet rings + taproot
        const r = w * 0.23;
        for (let ring = 4; ring >= 1; ring--) {
          ctx.strokeStyle = ring === 2 ? '#ef493c' : '#171717';
          ctx.beginPath();
          ctx.arc(cx, cy - h * 0.04, (r * ring) / 4, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.strokeStyle = '#171717';
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.04 + r);
        ctx.lineTo(cx, cy + h * 0.3);
        ctx.stroke();
      } else if (plateStyle === 'carrot') {
        // Tapered root + ruled depth ticks
        const topW = w * 0.16;
        const topY = cy - h * 0.24;
        const botY = cy + h * 0.26;
        ctx.fillStyle = '#ef493c';
        ctx.beginPath();
        ctx.moveTo(cx - topW, topY);
        ctx.lineTo(cx + topW, topY);
        ctx.lineTo(cx, botY);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#171717';
        ctx.stroke();

        // Depth ticks
        for (let t = 1; t <= 6; t++) {
          const ty = topY + ((botY - topY) * t) / 7;
          ctx.beginPath();
          ctx.moveTo(cx - topW * 1.3, ty);
          ctx.lineTo(cx - topW * 0.9, ty);
          ctx.stroke();
        }
      } else if (plateStyle === 'brassica') {
        // Ribbed leaf venation
        const topY = cy - h * 0.26;
        const botY = cy + h * 0.26;
        ctx.beginPath();
        ctx.moveTo(cx, topY);
        ctx.lineTo(cx, botY);
        ctx.stroke();

        for (let v = 0; v < 7; v++) {
          const y = topY + 24 + v * ((botY - topY - 40) / 6);
          const span = w * (0.12 + 0.14 * Math.sin((v / 6) * Math.PI));
          ctx.strokeStyle = v === 3 ? '#ef493c' : '#171717';
          ctx.beginPath();
          ctx.moveTo(cx, y);
          ctx.lineTo(cx - span, y - 16);
          ctx.moveTo(cx, y);
          ctx.lineTo(cx + span, y - 16);
          ctx.stroke();
        }
      } else {
        // Marigold radial florets
        const petals = 16;
        const rOuter = w * 0.26;
        const rInner = w * 0.09;
        for (let p = 0; p < petals; p++) {
          const a = (p / petals) * Math.PI * 2;
          ctx.strokeStyle = p % 4 === 0 ? '#ef493c' : '#171717';
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * rInner, cy + Math.sin(a) * rInner);
          ctx.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
          ctx.stroke();
        }
        ctx.strokeStyle = '#171717';
        ctx.beginPath();
        ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Plate code stamp in bottom-right inside frame
      ctx.fillStyle = '#171717';
      ctx.font = '400 10px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`PLATE ${code}`, w - pad - 8, h - pad - 10);
    };

    drawPlate();
    window.addEventListener('resize', drawPlate, { passive: true });
    return () => window.removeEventListener('resize', drawPlate);
  }, [plateStyle, code, variant]);

  return <canvas ref={canvasRef} className={styles.plateCanvas} aria-hidden="true" />;
}

export function ContourPlateCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const reduced = isReducedMotion();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, width, height);
      const totalLines = 22;
      const topPad = height * 0.08;
      const span = height * 0.84;

      for (let i = 0; i < totalLines; i++) {
        const isFifth = (i + 1) % 5 === 0;
        const baseY = topPad + (i / (totalLines - 1)) * span;
        ctx.strokeStyle = isFifth ? '#ef493c' : 'rgba(23, 23, 23, 0.2)';
        ctx.lineWidth = isFifth ? 1.5 : 1;

        ctx.beginPath();
        const step = 12;
        for (let x = 0; x <= width + step; x += step) {
          const primary = Math.sin(x * 0.0045 + t * 0.45 + i * 0.34) * 18;
          const harmonic = Math.sin(x * 0.0018 - t * 0.22 + i * 0.62) * 11;
          const y = baseY + primary + harmonic;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (reduced) {
      draw(0);
    } else {
      const start = performance.now();
      const loop = (now) => {
        draw((now - start) * 0.001);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.seasonCanvas} aria-hidden="true" />;
}
