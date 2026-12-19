import React, { useEffect, useRef } from 'react';
import {
  advanceCollageCards,
  advanceDustMotes,
  computeCardDrawRect,
  createCollageCards,
  createDustMotes,
} from '../utils/heroCollage';

// Curated photographic shots (real-world embassy, podium, caucus, and diplomatic photos)
// so the moving Hero backdrop looks clean and editorial without dense screen-capture grids
const HERO_COLLAGE_IMAGES = [
  '/assets/aistudio/1793676066943_d034d8c2.webp',
  '/assets/gallery/canadian_embassy_2.webp',
  '/assets/gallery/japanese_embassy_1.webp',
  '/assets/gallery/pakistani_embassy_1.webp',
  '/assets/aistudio/IMG_2187.HEIC_2f775602.webp',
  '/assets/aistudio/Copy_of_IREST_MUN_2022__Delegate____1__62b5ebf6.webp',
  '/assets/aistudio/296809289_1224756984958553_7490140469380717797_n_f3591566.webp',
  '/assets/gallery/canadian_embassy_1.webp',
  '/assets/gallery/japanese_embassy_2.webp',
  '/assets/gallery/pakistani_embassy_2.webp',
  '/assets/gallery/amnesty_intern_2023.webp',
  '/assets/aistudio/Copy_of_Copy_of_Model_OIC_2025__Delegate___3a16b296.webp',
  '/assets/aistudio/Copy_of_IREST_MUN_2022__Delegate___400d52d5.webp',
  '/assets/aistudio/IMG_20220802_100428_835_d0a6012a.webp',
];

export const HeroCollageBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameCountRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const loadedSprites: Array<HTMLCanvasElement | null> = new Array(
      HERO_COLLAGE_IMAGES.length
    ).fill(null);

    HERO_COLLAGE_IMAGES.forEach((src, index) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.onload = () => {
        const targetW = 460;
        const scale = Math.min(1, targetW / Math.max(1, img.naturalWidth));
        const off = document.createElement('canvas');
        off.width = Math.max(1, Math.round(img.naturalWidth * scale));
        off.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const offCtx = off.getContext('2d');
        if (offCtx) {
          offCtx.drawImage(img, 0, 0, off.width, off.height);
          loadedSprites[index] = off;
        }
      };
      img.src = src;
    });

    const cards = createCollageCards(8, HERO_COLLAGE_IMAGES.length);
    const motes = createDustMotes(42);

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = parent.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastTime = performance.now();
    let lastPaintTime = 0;

    const renderFrame = (now: number) => {
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }

      if (!reducedMotion && lastPaintTime !== 0 && now - lastPaintTime < 32) {
        return;
      }
      lastPaintTime = now;

      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!reducedMotion) {
        advanceCollageCards(cards, dt, HERO_COLLAGE_IMAGES.length);
        advanceDustMotes(motes, dt);
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const vw = canvas.width / dpr;
      const vh = canvas.height / dpr;
      const isDesktop = vw >= 768;

      ctx.clearRect(0, 0, vw, vh);

      // Deep midnight diplomatic stage backdrop
      const bgGrad = ctx.createRadialGradient(
        vw * (isDesktop ? 0.66 : 0.52),
        vh * 0.48,
        20,
        vw * 0.55,
        vh * 0.5,
        Math.max(vw, vh) * 0.85
      );
      bgGrad.addColorStop(0, '#0d1833');
      bgGrad.addColorStop(0.55, '#070d1e');
      bgGrad.addColorStop(1, '#040711');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, vw, vh);

      // Draw back-to-front by depth with solid dark card backing so photos stay crisp and never ghost-bleed
      const sorted = [...cards].sort((a, b) => a.z - b.z);

      for (let i = 0; i < sorted.length; i++) {
        const card = sorted[i];
        const sprite = loadedSprites[card.photoIndex];
        if (!sprite) continue;

        const rect = computeCardDrawRect(card, vw, vh, isDesktop);
        if (rect.opacity <= 0.03) continue;

        const radius = Math.max(5, Math.min(11, rect.width * 0.035));
        const cardAlpha = rect.opacity * (isDesktop ? 0.94 : 0.96);

        // Opaque dark matte plate behind each photo so overlapping corners stay clean without ghost transparency
        ctx.save();
        ctx.globalAlpha = cardAlpha;
        ctx.fillStyle = '#070d1e';
        ctx.beginPath();
        ctx.roundRect(rect.x, rect.y, rect.width, rect.height, radius);
        ctx.fill();

        const imgRatio = sprite.width / Math.max(1, sprite.height);
        const boxRatio = rect.width / Math.max(1, rect.height);
        let sx = 0;
        let sy = 0;
        let sw = sprite.width;
        let sh = sprite.height;

        if (imgRatio > boxRatio) {
          sw = sprite.height * boxRatio;
          sx = (sprite.width - sw) / 2;
        } else {
          sh = sprite.width / boxRatio;
          sy = Math.max(0, (sprite.height - sh) * 0.25);
        }

        ctx.clip();
        ctx.drawImage(sprite, sx, sy, sw, sh, rect.x, rect.y, rect.width, rect.height);

        // Gentle atmospheric tint on distant cards so foreground feels deeper without crushing mobile visibility
        const dimStrength = Math.max(
          0,
          (isDesktop ? 0.32 : 0.18) - card.z * (isDesktop ? 0.26 : 0.15)
        );
        if (dimStrength > 0.01) {
          ctx.fillStyle = `rgba(6, 10, 22, ${dimStrength.toFixed(2)})`;
          ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
        }
        ctx.restore();

        // Crisp subtle depth frame
        ctx.save();
        ctx.globalAlpha = cardAlpha;
        ctx.strokeStyle = `rgba(3, 6, 15, ${(0.55 + card.z * 0.25).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(rect.x, rect.y, rect.width, rect.height, radius);
        ctx.stroke();

        ctx.strokeStyle = `rgba(223, 185, 122, ${(0.16 + card.z * 0.2).toFixed(2)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(rect.x, rect.y, rect.width, rect.height, radius);
        ctx.stroke();
        ctx.restore();
      }

      // Floating warm golden bokeh particles drifting slowly upward
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const twinkle = 0.65 + 0.35 * Math.sin(m.phase);
        const mx = m.x * vw;
        const my = m.y * vh;
        ctx.save();
        ctx.globalAlpha = m.alpha * twinkle * 0.72;
        ctx.fillStyle = i % 3 === 0 ? '#f6dfa8' : '#dfb97a';
        ctx.beginPath();
        ctx.arc(mx, my, m.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      frameCountRef.current += 1;
      if (frameCountRef.current === 1) {
        canvas.dataset.collageActive = 'true';
      }
      (window as unknown as { __heroCollageFrames?: number }).__heroCollageFrames =
        frameCountRef.current;
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="hero-collage-canvas"
      data-collage-active="false"
      className="h-full w-full block"
      aria-hidden="true"
    />
  );
};
