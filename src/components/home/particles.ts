// Sample the word itself so the particle contours follow the loaded variable font.
export function createWord(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const pixelRatio = Math.min(1.6, window.devicePixelRatio);
  canvas.width = w * pixelRatio;
  canvas.height = h * pixelRatio;
  ctx.scale(pixelRatio, pixelRatio);
  const mask = document.createElement('canvas');
  mask.width = w;
  mask.height = h;
  const brush = mask.getContext('2d')!;
  const font = (size: number) => '800 ' + size + 'px "Schibsted Grotesk", sans-serif';
  brush.font = font(100);
  const size = Math.min(h * 0.415, 351, (w * (w < 720 ? 0.84 : 0.7) * 100) / brush.measureText('Tauva').width);
  brush.font = font(size);
  brush.textAlign = 'center';
  const bounds = brush.measureText('Tauva');
  const baseline = h * 0.435 + (bounds.actualBoundingBoxAscent - bounds.actualBoundingBoxDescent) / 2;
  brush.fillText('Tauva', w / 2, baseline);
  canvas.parentElement?.style.setProperty('--tag-top', baseline + size * 0.31 + 'px');
  const pixels = brush.getImageData(0, 0, w, h).data;
  const filled = (x: number, y: number) => pixels[(y * w + x) * 4 + 3] > 110;
  const random = Math.random;
  const colors = ['#ffffff', '#ccdfff', '#ffe2bf'];
  const glows = colors.map((color) => {
    const light = document.createElement('canvas');
    light.width = light.height = 40;
    const c = light.getContext('2d')!;
    const g = c.createRadialGradient(20, 20, 0, 20, 20, 20);
    g.addColorStop(0, color);
    g.addColorStop(0.15, color + '88');
    g.addColorStop(0.45, color + '24');
    g.addColorStop(1, color + '00');
    c.fillStyle = g;
    c.fillRect(0, 0, 40, 40);
    return light;
  });
  function point(x: number, y: number, edge = false, star = false) {
    const angle = random() * Math.PI * 2;
    const distance = 0.58 + random() * 0.65;
    return {
      x,
      y,
      dx: Math.cos(angle) * w * distance + w / 2 - x,
      dy: Math.sin(angle) * h * distance + h / 2 - y,
      drift: (random() - 0.5) * h * 0.48,
      side: Math.sign(x - w / 2) * (0.4 + random() * 0.85) * w,
      tint: edge || random() < 0.7 ? 0 : random() < 0.6 ? 1 : 2,
      radius:
        (star ? 0.25 + random() ** 3 * 1.1 : (edge ? 0.72 : 0.42) + random() ** 3 * 1.3) * (w < 600 ? 0.78 : 1),
      delay: random() * 650,
      phase: angle,
      speed: 0.001 + random() * 0.003,
      star,
      edge,
    };
  }
  const dots: ReturnType<typeof point>[] = [];
  const spacing = Math.max(2.5, size / 51);
  const edgeRate = Math.min(0.85, 158 / size);
  for (let y = Math.max(1, Math.floor(baseline - size)); y < baseline + size * 0.08; y++) {
    for (let x = 1; x < w; x++) {
      if (!filled(x, y)) continue;
      const edge = !filled(x - 1, y) || !filled(x + 1, y) || !filled(x, y - 1) || !filled(x, y + 1);
      if (random() < (edge ? edgeRate : 1 / (spacing * spacing))) {
        dots.push(point(x + random() * 2 - 1, y + random() * 2 - 1, edge));
      }
    }
  }
  for (let i = 0; i < Math.max(150, (w * h) / 2050); i++)
    dots.push(point(random() * w, random() * h, false, true));

  return function draw(time: number, exit: number) {
    ctx.clearRect(0, 0, w, h);
    const movement = exit * exit * (3 - 2 * exit) * exit;
    ctx.globalCompositeOperation = 'lighter';
    for (const p of dots) {
      const travel = p.star ? 0 : 1 - Math.min(1, Math.max(0, (time - p.delay) / 1700));
      if (travel === 1) continue;
      const shimmer = Math.sin(p.phase + time * p.speed);
      const shift = travel ** 3;
      const x = p.x + shift * p.dx + (p.star ? shimmer * 2 : p.side * movement);
      const y = p.y + shift * p.dy + (p.star ? 0 : p.drift * movement + (p.edge ? 0 : shimmer));
      if (x < 0 || x >= w || y < 0 || y >= h) continue;
      ctx.globalAlpha = (1 - shift) * (0.68 + 0.3 * shimmer) * (p.edge ? 1 : 0.85);
      const r = p.radius;
      if (r > 1.22) {
        const halo = r * 5.4;
        ctx.drawImage(glows[p.tint], x - halo, y - halo, 2 * halo, 2 * halo);
      }
      ctx.fillStyle = colors[p.tint];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  };
}
