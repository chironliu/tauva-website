import { createWord } from './particles';

const progress = (n: number, start: number, end: number) =>
  Math.min(1, Math.max(0, (n - start) / (end - start)));

export function animateSequence(root: HTMLElement) {
  const pin = root.querySelector<HTMLElement>('.tv-stage')!;
  const cue = root.querySelector<HTMLButtonElement>('.tv-cue')!;
  const canvas = root.querySelector<HTMLCanvasElement>('.tv-stars')!;
  const video = root.querySelector('video')!;
  const layers = [...root.querySelectorAll<HTMLCanvasElement>('.tv-echo')];
  const captions = [...root.querySelectorAll<HTMLElement>('.tv-caption')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce), (max-height:640px), (max-width:760px)');
  let render: ReturnType<typeof createWord>;
  let start = 0,
    last = -100,
    scatter = 0,
    raf = 0,
    resize = 0,
    scrollFrame = 0;
  let disposed = false,
    depth = 0,
    visible = true;
  function tick(time: number) {
    raf = 0;
    if (document.hidden || !visible || reduced.matches) return;
    if (!start) start = time;
    if (time - last > 1000 / 35) {
      if (scatter < 1) render?.(time - start, scatter);
      if (depth > 0 && video.readyState >= 2) {
        // Mirror the same frame on both depth planes, without another video request or reading pixels.
        for (const layer of layers) {
          const scale = Math.max(layer.width / video.videoWidth, layer.height / video.videoHeight);
          const width = video.videoWidth * scale,
            height = video.videoHeight * scale;
          layer
            .getContext('2d')
            ?.drawImage(video, (layer.width - width) / 2, (layer.height - height) / 2, width, height);
        }
      }
      last = time;
    }
    if (scatter < 1 || (depth > 0 && !video.paused)) schedule();
  }
  function schedule() {
    if (!raf && !disposed) raf = requestAnimationFrame(tick);
  }
  function update() {
    scrollFrame = 0;
    const rect = root.getBoundingClientRect();
    const height = window.innerHeight,
      mobile = window.innerWidth <= 760;
    const distance = 68 + (mobile ? 8 : 12) - rect.top;
    const introHeight = height * 0.6;
    const offset = progress(distance, 0, introHeight);
    const p = progress(distance, introHeight, rect.height - height + 68);
    const zoom = progress(p, 0, 0.2),
      right = progress(p, 0.36, 0.49),
      left = progress(p, 0.64, 0.77);
    const opacity = [
      1 - progress(p, 0.025, 0.17),
      progress(p, 0.16, 0.23) * (1 - progress(p, 0.36, 0.44)),
      progress(p, 0.4, 0.5) * (1 - progress(p, 0.67, 0.75)),
      progress(p, 0.71, 0.81),
    ];
    scatter = offset;
    depth = progress(p, 0.08, 0.28);
    const set = (name: string, value: number | string) => root.style.setProperty('--' + name, String(value));
    set('word', 1 - progress(offset, 0, 0.55));
    canvas.style.visibility = offset >= 1 ? 'hidden' : 'visible';
    set('veil', 1 - progress(offset, 0.36, 0.7));
    set('cue', 1 - progress(p, 0.025, 0.17));
    cue.hidden = p > 0.17 || reduced.matches;
    const presence = mobile ? 1 : 1 - progress(p, 0.87, 1);
    set('presence', presence);
    pin.inert = !reduced.matches && presence < 0.2;
    set('scale', 1 - zoom * (mobile ? 0.16 : 0.47));
    set('pan', (right - 2 * left) * (mobile ? 2 : 14) + 'vw');
    set('lift', -zoom * (mobile ? 21 : 7) + right * (mobile ? 0 : 8) + 'vh');
    set('yaw', -18 * zoom - 17 * right - 15 * left + 'deg');
    set('pitch', -28 * right + 'deg');
    set('depth', depth);
    captions.forEach((el, i) => {
      el.style.opacity = String(opacity[i]);
      el.inert = !reduced.matches && opacity[i] < 0.5;
    });
    schedule();
  }
  function scroll() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(update);
  }
  function prepare() {
    if (disposed) return;
    if (!reduced.matches) render = createWord(canvas);
    root.dataset.ready = String(!!render);
    update();
  }
  function resized() {
    window.clearTimeout(resize);
    resize = window.setTimeout(prepare, 120);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  });
  observer.observe(pin);
  document.fonts.load('800 120px "Schibsted Grotesk"', 'Tauva').then(prepare, prepare);
  update();
  video.addEventListener('play', schedule);
  document.addEventListener('visibilitychange', schedule);
  window.addEventListener('scroll', scroll, { passive: true });
  window.addEventListener('resize', resized);
  reduced.addEventListener('change', prepare);
  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    cancelAnimationFrame(scrollFrame);
    clearTimeout(resize);
    observer.disconnect();
    video.removeEventListener('play', schedule);
    document.removeEventListener('visibilitychange', schedule);
    window.removeEventListener('scroll', scroll);
    window.removeEventListener('resize', resized);
    reduced.removeEventListener('change', prepare);
  };
}
