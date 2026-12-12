import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { useSite, type Locale } from '../i18n';
import { animateSequence } from './home/sequence';
import './home/hero.css';

const en = {
  tagline: 'Full-stack AI infrastructure and solutions provider',
  title: 'Dedicated to AI.\nBuilt around your workflows.',
  intro: 'We help teams bring AI to the work they do every day.',
  discuss: 'Discuss your workflow',
  explore: 'Explore our capabilities',
  scroll: 'Scroll to explore',
  pause: 'Pause video',
  play: 'Play video',
  unavailable: 'Video unavailable',
  start: 'We start with the work,\nnot the model.',
  startText:
    'We map a process with the people who run it. Together we identify where time is lost and agree on the rules an AI assistant must follow.',
  field: 'Tested on your own data',
  prove: 'Nothing goes live until it’s proven.',
  proveText:
    'First we check the AI against past cases. Then your team compares its suggestions with their own decisions before using it in production.',
  steps: 'How a first project runs',
  people: 'People stay accountable',
  choose: 'AI reads.\nYour people decide.',
  chooseText:
    'Let AI review documents and flag exceptions at scale. The people responsible for each decision keep control of approvals.',
  next: 'See where to start',
};
const copy: Record<Locale, typeof en> = {
  en,
  'zh-HK': {
    tagline: '全棧 AI 基礎設施與解決方案提供商',
    title: '專注 AI，\n從你的工作流程出發。',
    intro: '讓人工智能融入團隊每天的實際工作。',
    discuss: '與我們討論需求',
    explore: '探索解決方案',
    scroll: '向下探索',
    pause: '暫停影片',
    play: '播放影片',
    unavailable: '影片暫時無法播放',
    start: '先了解工作，再選擇模型。',
    startText: '我們與前線同事一起梳理整個流程，找出最耗時的環節，再由資深同事確認 AI 必須遵守的業務規則。',
    field: '用你的數據驗證',
    prove: '驗證有效，才投入服務。',
    proveText: '先以過往個案測試，再讓 AI 在日常工作中提出建議。團隊比較實際結果，確認有幫助才正式採用。',
    steps: '了解首個項目流程',
    people: '決策權留給團隊',
    choose: 'AI 閱讀，\n由你決定。',
    chooseText: 'AI 可批量核對文件、標示異常，審批和最終決定依然由負責的同事掌握。',
    next: '選擇第一個應用場景',
  },
  'zh-CN': {
    tagline: '全栈 AI 基础设施与解决方案提供商',
    title: '专注 AI，\n从你的工作流程出发。',
    intro: '让人工智能融入团队每天的实际工作。',
    discuss: '与我们讨论需求',
    explore: '探索解决方案',
    scroll: '向下探索',
    pause: '暂停视频',
    play: '播放视频',
    unavailable: '视频暂时无法播放',
    start: '先了解工作，再选择模型。',
    startText: '我们与一线同事一起梳理整个流程，找出最耗时的环节，再由资深同事确认 AI 必须遵守的业务规则。',
    field: '用你的数据验证',
    prove: '验证有效，再正式上线。',
    proveText: '先用历史案例测试，再让 AI 在日常工作中提出建议。团队比较实际结果，确认有帮助才正式采用。',
    steps: '了解首个项目流程',
    people: '决策权留给团队',
    choose: 'AI 阅读，\n由你决定。',
    chooseText: 'AI 可批量核对文件、标出异常，审批和最终决定依然由负责的同事掌握。',
    next: '选择第一个应用场景',
  },
};

export default function Hero() {
  const { locale } = useSite();
  const c = copy[locale];
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [error, setError] = useState(false);
  useEffect(() => {
    const media = video.current!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function onMotion() {
      if (motion.matches) media.pause();
    }
    onMotion();
    motion.addEventListener('change', onMotion);
    const dispose = animateSequence(root.current!);
    return () => {
      dispose();
      motion.removeEventListener('change', onMotion);
    };
  }, []);
  const toggleVideo = () => {
    const media = video.current!;
    if (!media.paused) return media.pause();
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
            poster="/sites/home/hk-poster.jpg"
            autoPlay={!matchMedia('(prefers-reduced-motion: reduce)').matches}
            loop
            muted
            playsInline
            onPause={() => setPaused(true)}
            onPlay={() => setPaused(false)}
            onError={() => setError(true)}
          >
            <source
              src="https://www.confluxfortune.com/media/cg_hk_bg.mp4"
              type="video/mp4"
              onError={() => setError(true)}
            />
          </video>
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
            <a className="tv-link" href="#contact">
              {c.discuss}
              <ArrowUpRight />
            </a>
            <a className="tv-link tv-outline" href="#approach">
              {c.explore}
              <ArrowUpRight />
            </a>
          </div>
        </header>
        <div className="tv-caption tv-first">
          <h2>{c.start}</h2>
          <p>{c.startText}</p>
        </div>
        <div className="tv-caption tv-second">
          <p className="tv-kicker">{c.field}</p>
          <h2>{c.prove}</h2>
          <p>{c.proveText}</p>
          <a className="tv-link tv-outline" href="#how-it-works">
            {c.steps}
            <ArrowUpRight />
          </a>
        </div>
        <div className="tv-caption tv-third">
          <p className="tv-kicker">{c.people}</p>
          <h2>{c.choose}</h2>
          <p>{c.chooseText}</p>
          <a className="tv-link tv-outline" href="#industries">
            {c.next}
            <ArrowUpRight />
          </a>
        </div>
        <button
          type="button"
          className="tv-cue"
          onClick={() =>
            window.scrollTo({ top: root.current!.offsetTop + innerHeight * 1.25 - 68, behavior: 'smooth' })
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
