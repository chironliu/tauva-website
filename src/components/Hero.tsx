import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { useSite, type Locale } from '../i18n';
import { animateSequence } from './home/sequence';

const en = {
  tagline: 'Hong Kong · Enterprise AI',
  title: 'Enterprise AI integration',
  intro: 'Tauva connects your office tools and business systems. Start with one task, such as checking a shipment against its manifest.',
  explore: 'Explore industries',
  scroll: 'Scroll to explore',
  pause: 'Pause video',
  play: 'Play video',
  unavailable: 'Video unavailable',
  shipping: 'Spot differences between documents.',
  shippingText: 'Before loading, AI compares the manifest with shipping documents and flags discrepancies for the port team to verify.',
  finance: 'Banking and finance',
  risk: 'Trace a risk alert to the transaction.',
  riskText: 'AI brings the relevant accounts and transactions together so analysts can investigate the alert and decide what to do next.',
  financeLink: 'Explore fintech',
  industry: 'Industry applications',
  workflow: 'Where could AI help your team?',
  workflowText: 'See how eight industries use AI for tasks like drafting replies to residents and planning equipment checks.',
  next: 'View industries',
};
const copy: Record<Locale, typeof en> = {
  en,
  'zh-HK': {
    tagline: '香港 · 企業 AI',
    title: '企業 AI 落地與系統整合',
    intro: 'Tauva 把 AI 接入辦公工具及業務系統。先選一項工作，例如核對貨運單據，試出能省下多少覆核時間。',
    explore: '查看行業應用',
    scroll: '向下探索',
    pause: '暫停影片',
    play: '播放影片',
    unavailable: '影片暫時無法播放',
    shipping: '用 AI 找出單據之間的差異',
    shippingText: '裝貨前，AI 比對貨物清單與運輸文件，標示差異供碼頭人員確認。',
    finance: '銀行與金融',
    risk: '從風險提示追溯相關交易',
    riskText: 'AI 整理相關賬戶及交易記錄，讓分析師查核異常情況，再決定如何跟進。',
    financeLink: '了解金融科技方案',
    industry: '行業應用',
    workflow: '你的團隊在哪個環節需要協助？',
    workflowText: '從草擬回覆市民的電郵到安排設備檢查，看看不同行業如何用 AI 處理重複工作。',
    next: '瀏覽八個行業',
  },
  'zh-CN': {
    tagline: '香港 · 企业 AI',
    title: '企业 AI 落地与系统集成',
    intro: 'Tauva 把 AI 接入办公工具和业务系统。先选一项工作，例如核对货运单据，测出能节省多少复核时间。',
    explore: '查看行业应用',
    scroll: '向下探索',
    pause: '暂停视频',
    play: '播放视频',
    unavailable: '视频暂时无法播放',
    shipping: '用 AI 找出单据之间的差异',
    shippingText: '装货前，AI 比对货物清单与运输文件，标出差异供码头人员确认。',
    finance: '银行与金融',
    risk: '从风险提示追溯相关交易',
    riskText: 'AI 整理相关账户和交易记录，方便分析师核查异常情况，决定下一步如何处理。',
    financeLink: '了解金融科技方案',
    industry: '行业应用',
    workflow: '你的团队在哪个环节需要帮助？',
    workflowText: '从起草市民咨询的回复到安排设备检修，看看不同行业如何用 AI 处理重复工作。',
    next: '浏览八个行业',
  },
};

const filmUrl = 'https://www.confluxfortune.com/media/cg_hk_bg.mp4';

export default function Hero() {
  const { locale, t, href } = useSite();
  const c = copy[locale];
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    const media = video.current!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function onMotion() {
      if (motion.matches) media.pause();
    }
    onMotion();
    motion.addEventListener('change', onMotion);
    // Keep the poster and particle animation independent of the remote film.
    // Load it only when a desktop visitor scrolls into the sequence or chooses Play.
    function startFilm() {
      if (media.src || motion.matches || !matchMedia('(min-width: 761px) and (min-height: 641px)').matches) return;
      const { top, bottom } = root.current!.getBoundingClientRect();
      if (top >= 0 || bottom < innerHeight) return;
      media.src = filmUrl;
      void media.play().catch(() => setPaused(true));
    }
    window.addEventListener('scroll', startFilm, { passive: true });
    const dispose = animateSequence(root.current!);
    return () => {
      dispose();
      window.removeEventListener('scroll', startFilm);
      motion.removeEventListener('change', onMotion);
    };
  }, []);
  const toggleVideo = () => {
    const media = video.current!;
    if (!media.paused) return media.pause();
    if (!media.src) media.src = filmUrl;
    if (error) {
      media.load();
      setError(false);
    }
    media.play().catch(() => setError(true));
  };
  return (
    <section className="tv-sequence" ref={root} aria-label="Tauva">
      <div className="tv-stage">
        <svg width="0" height="0" aria-hidden="true">
          <filter id="tv-contours" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" preserveAlpha="true" />
            <feColorMatrix values="0 0 0 0 .7 0 0 0 0 .9 0 0 0 0 .67 1.4 0 0 0 0" />
          </filter>
        </svg>
        <div className="tv-film" aria-hidden="true">
          <canvas className="tv-echo tv-back" width="800" height="640" />
          <video
            ref={video}
            poster="/sites/home/hk-poster.webp"
            preload="none"
            loop
            muted
            playsInline
            onPause={() => setPaused(true)}
            onPlay={() => setPaused(false)}
            onError={() => setError(true)}
          />
          <canvas className="tv-echo tv-front" width="800" height="640" />
        </div>
        <div className="tv-word">
          <canvas aria-hidden="true" className="tv-stars" />
          <span className="tv-static-name">Tauva</span>
          <p>{c.tagline}</p>
        </div>
        <header className="tv-caption tv-intro">
          <h1>
            <span className="sr-only">Tauva — </span>
            {c.title}
          </h1>
          <p>{c.intro}</p>
          <div>
            <a className="tv-link" href="#assistants">
              {t('products')}
              <ArrowDown />
            </a>
            <a className="tv-link tv-outline" href="#industries">
              {c.explore}
              <ArrowDown />
            </a>
            <a className="tv-text-link" href="#contact">{t('contact')} <ArrowUpRight /></a>
          </div>
        </header>
        <div className="tv-caption tv-first">
          <h2>{c.shipping}</h2>
          <p>{c.shippingText}</p>
        </div>
        <div className="tv-caption tv-second">
          <p className="tv-kicker">{c.finance}</p>
          <h2>{c.risk}</h2>
          <p>{c.riskText}</p>
          <a className="tv-link tv-outline" href={href('/finance')}>
            {c.financeLink}
            <ArrowUpRight />
          </a>
        </div>
        <div className="tv-caption tv-third">
          <p className="tv-kicker">{c.industry}</p>
          <h2>{c.workflow}</h2>
          <p>{c.workflowText}</p>
          <a className="tv-link tv-outline" href="#industries">
            {c.next}
            <ArrowUpRight />
          </a>
        </div>
        <button
          type="button"
          className="tv-cue"
          onClick={() =>
            window.scrollTo({ top: root.current!.offsetTop + innerHeight * 1.3 - 68, behavior: 'smooth' })
          }
        >
          {c.scroll}
          <ArrowDown size={16} />
        </button>
        <button
          type="button"
          className="tv-pause"
          onClick={toggleVideo}
          aria-label={paused || error ? c.play : c.pause}
        >
          {error && <span>{c.unavailable}</span>}
          {paused || error ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
    </section>
  );
}
