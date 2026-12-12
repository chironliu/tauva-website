import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

const grid = '/sites/business/banner-grid-warm-hd.webp';

// Refract the grid through expanding annuli, drawing only while ripples are visible.
export default function WaterGrid() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const surface = canvas.current;
    const hero = surface?.parentElement;
    const ctx = surface?.getContext('2d');
    if (!surface || !hero || !ctx || reduced || !matchMedia('(any-pointer:fine)').matches) return;
    const texture = new Image();
    texture.src = grid;
    const waves: { x: number; y: number; start: number }[] = [];
    let frame = 0;

    const draw = (now: number) => {
      frame = 0;
      const { width, height } = surface;
      ctx.clearRect(0, 0, width, height);
      const scale = Math.max(width / texture.naturalWidth, height / texture.naturalHeight);
      const w = texture.naturalWidth * scale;
      const h = texture.naturalHeight * scale;
      while (waves.length && now - waves[0].start > 1200) waves.shift();
      for (const { x, y, start } of waves) {
        const t = Math.max(0, now - start) / 1200;
        const radius = Math.sqrt(t) * 170;
        ctx.globalAlpha = (1 - t) ** 2;
        for (let i = 0; i < 8; i++) {
          const outer = radius - i * 4;
          if (outer <= 4) break;
          const zoom = 1 + .055 * Math.sin(i * Math.PI / 4);
          ctx.save();
          ctx.beginPath();
          ctx.arc(x, y, outer, 0, 2 * Math.PI);
          ctx.arc(x, y, outer - 4, 0, 2 * Math.PI, true);
          ctx.clip('evenodd');
          ctx.translate(x, y);
          ctx.scale(zoom, zoom);
          ctx.drawImage(texture, (width - w) / 2 - x, (height - h) / 2 - y, w, h);
          ctx.restore();
        }
      }
      if (waves.length) frame = requestAnimationFrame(draw);
    };

    const ripple = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || !texture.complete || !texture.naturalWidth) return;
      const last = waves.at(-1);
      const start = performance.now();
      if (last && start - last.start < 110) return;
      const { x, y, width, height } = hero.getBoundingClientRect();
      if (surface.width !== Math.round(width)) surface.width = Math.round(width);
      if (surface.height !== Math.round(height)) surface.height = Math.round(height);
      if (waves.length >= 4) waves.shift();
      waves.push({ x: event.clientX - x, y: event.clientY - y, start });
      if (!frame) frame = requestAnimationFrame(draw);
    };

    hero.addEventListener('pointermove', ripple);
    return () => {
      hero.removeEventListener('pointermove', ripple);
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, surface.width, surface.height);
    };
  }, [reduced]);

  return <canvas className="part-water" ref={canvas} aria-hidden style={{ backgroundImage: `url(${grid})` }} />;
}
