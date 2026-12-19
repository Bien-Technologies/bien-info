'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { HERO_HOOK_SIGNALS } from '@/data/site';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';
import { ProductBrandLogo } from './ProductBrandLogo';

export function HeroOrbStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeSignal = HERO_HOOK_SIGNALS[activeIdx];

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;

    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const parallax = parallaxRef.current;
    if (!stage || !canvas || prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    function onMove(e: MouseEvent) {
      if (!stage) return;
      const r = stage.getBoundingClientRect();
      targetX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      targetY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    }

    function onLeave() {
      targetX = 0;
      targetY = 0;
    }

    if (hasHover) {
      stage.addEventListener('mousemove', onMove);
      stage.addEventListener('mouseleave', onLeave);
    }

    const particleCount = 176;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const fibPoints: Array<{ x: number; y: number; z: number; hue: string; phase: number }> = [];

    for (let i = 0; i < particleCount; i++) {
      const py = 1 - (i / (particleCount - 1)) * 2;
      const rad = Math.sqrt(1 - py * py);
      const theta = golden * i;
      fibPoints.push({
        x: Math.cos(theta) * rad,
        y: py,
        z: Math.sin(theta) * rad,
        hue: i % 4 === 0 ? '194, 65, 12' : i % 4 === 1 ? '10, 108, 216' : i % 4 === 2 ? '10, 125, 92' : '224, 142, 27',
        phase: i * 0.21,
      });
    }

    let cw = 460;
    let ch = 460;

    function sizeCanvas() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(rect.width, 260);
      ch = Math.max(rect.height, 260);
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    sizeCanvas();
    window.addEventListener('resize', sizeCanvas, { passive: true });

    let rafId = 0;

    function render(t: number) {
      if (!ctx) return;
      curX += (targetX - curX) * 0.065;
      curY += (targetY - curY) * 0.065;

      if (parallax) {
        parallax.style.transform = `translate3d(${(curX * 10).toFixed(2)}px,${(curY * 10).toFixed(2)}px,0)`;
      }

      ctx.clearRect(0, 0, cw, ch);
      const cx = cw * 0.5;
      const cy = ch * 0.49;
      const baseRadius = Math.min(cw, ch) * 0.41;
      const rotY = t * 0.00026 + curX * 0.26;
      const rotX = 0.22 + curY * 0.2;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * (1.03 + 0.015 * Math.sin(t * 0.0012)), 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(13, 27, 62, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();

      for (let k = 0; k < fibPoints.length; k++) {
        const p = fibPoints[k];
        const wave = 1 + 0.06 * Math.sin(p.y * 4.5 + t * 0.0015 + p.phase);
        const x0 = p.x * wave;
        const y0 = p.y * wave;
        const z0 = p.z * wave;

        const x1 = x0 * cosY - z0 * sinY;
        const z1 = x0 * sinY + z0 * cosY;
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;

        const perspective = 2.6 / (2.6 - z2);
        const sx = cx + x1 * baseRadius * perspective;
        const sy = cy + y2 * baseRadius * perspective;
        const depthAlpha = Math.max(0.08, Math.min(0.5, (z2 + 1.15) * 0.24));
        const dotR = Math.max(0.9, (z2 + 1.3) * 1.15);

        ctx.beginPath();
        ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${depthAlpha.toFixed(3)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    }

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', sizeCanvas);
      if (hasHover) {
        stage.removeEventListener('mousemove', onMove);
        stage.removeEventListener('mouseleave', onLeave);
      }
    };
  }, []);

  return (
    <div className="hero-stage-stack">
      <div className="orb-stage" ref={stageRef}>
        <canvas className="orb-aura-canvas" ref={canvasRef} aria-hidden="true" />
        <div className="orb-parallax" ref={parallaxRef}>
          <div className="orb-float-wrap">
            <img
              className="orb-img"
              src="/art/light-ai-mind-orb-v2.jpg"
              alt="Translucent liquid-crystal sapphire and aqua AI mind sculpture"
              width={1024}
              height={1024}
              loading="eager"
            />
          </div>
        </div>
      </div>

      {/* Above-the-fold Flagship Signal Hook: Skilluna + BienElevate */}
      <div className="hero-hook-dock">
        <div
          className="hook-tabs hook-tabs-2"
          role="tablist"
          aria-label="Inspect Bien flagship products"
        >
          {HERO_HOOK_SIGNALS.map((sig, i) => (
            <button
              key={sig.id}
              type="button"
              role="tab"
              aria-selected={i === activeIdx}
              className={`hook-tab${i === activeIdx ? ' is-active' : ''}`}
              onClick={() => setActiveIdx(i)}
            >
              <ProductBrandLogo product={sig.id} variant="symbol" height={17} decorative />
              <span>{sig.shortLabel}</span>
            </button>
          ))}
        </div>

        <div key={activeSignal.id} className="hook-readout" role="tabpanel">
          <div className="hook-row is-muted">
            <span className="hook-tag gap">Today</span>
            <p>{activeSignal.gapLine}</p>
          </div>
          <div className="hook-row">
            <span className="hook-tag ready">With Bien</span>
            <p>{activeSignal.readyLine}</p>
          </div>
          <div className="hook-footer">
            <ProductBrandLogo product={activeSignal.id} variant="light" height={26} />
            {activeSignal.external ? (
              <a
                className="inline-link"
                href={activeSignal.href}
                rel="noopener"
                aria-label={activeSignal.ariaLabel}
                style={{ fontSize: '13px', padding: '2px 0' }}
              >
                Explore Bien Elevate
                <ArrowUpRightIcon size={12} />
              </a>
            ) : (
              <Link
                className="inline-link arrow-right"
                href={activeSignal.href}
                style={{ fontSize: '13px', padding: '2px 0' }}
              >
                Explore Bien Skilluna
                <ArrowRightIcon size={12} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
