import { useInteractive } from './useInteractive';
import { signal } from '../../interactions';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Copy } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { contactEmail, useSite } from '../../i18n';
import { common } from '../../i18n/common';
import { articlePages, type ArticlePage, type BlogPage } from '../../i18n/routes';
import { Reconciliation } from './Reconciliation';
import { Calculator } from './Calculator';
import { labels, posts } from './content';
import type { Section } from './types';

function Cover({ page, eager = false }: { page: ArticlePage, eager?: boolean }) {
  const { locale } = useSite();
  return (
    <img className="blog-cover" alt={posts[page].content[locale].alt} width="1440" height="810" src={'/sites/' + page + '.webp'}
      loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} />
  );
}

function Card({ page, featured = false }: { page: ArticlePage, featured?: boolean }) {
  const { locale, href } = useSite();
  const { topic, summary } = posts[page].content[locale];
  return (
    <a href={href('/' + page)} className={featured ? 'blog-feature' : 'blog-card'}>
      <Cover page={page} eager={featured} />
      <div>
        <div className="blog-meta">
          <span>{topic}</span>
          <time dateTime={posts[page].date}>{labels[locale].updated} {posts[page].date}</time>
        </div>
        <h2>{common[locale].title[page]}</h2>
        <p>{summary}</p>
        <span className="blog-link">{labels[locale].read} <ArrowRight size={18} aria-hidden /></span>
      </div>
    </a>
  );
}

function BlogIndex() {
  const { locale, href } = useSite();
  const ui = labels[locale];
  const [first, ...rest] = articlePages;
  return (
    <>
      <header className="blog-heading">
        <div className="blog-kicker">Tauva Blog</div>
        <h1>{common[locale].title.blog}</h1>
        <nav className="blog-topics" aria-label={ui.topics}>
          {articlePages.map(page => <a key={page} href={href('/' + page)}>{posts[page].content[locale].topic}</a>)}
          <a href={href('/about#editorial')}>{ui.editorial} <ArrowUpRight size={15} aria-hidden /></a>
        </nav>
      </header>
      <Card page={first} featured />
      <div className="blog-grid">{rest.map(page => <Card key={page} page={page} />)}</div>
    </>
  );
}

function QuoteTemplate({ text, label }: { text: string, label: string }) {
  const { locale } = useSite();
  const ready = useInteractive();
  const [action, setAction] = useState<'copy' | 'copied' | 'manual'>('copy');
  async function copyText() {
    try {
      await navigator.clipboard.writeText(text);
      signal('template_copied');
      setAction('copied');
    } catch {
      setAction('manual');
    }
  }
  return (
    <div className="blog-example">
      {text}
      <button type="button" disabled={!ready} onClick={copyText} aria-live="polite">
        <Copy size={16} aria-hidden />{action === 'copy' ? label : labels[locale][action]}
      </button>
    </div>
  );
}

function Chapter({ section, copyLabel }: { section: Section, copyLabel: string }) {
  const { locale } = useSite();
  const { id, heading, text, table, calculator, steps, example, sources } = section;
  return (
    <section id={id}>
      <h2>{heading}</h2>
      {text.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {calculator && <Calculator />}
      {section.reconciliation && <Reconciliation />}
      {table && (
        <div className="blog-table" tabIndex={0} role="region" aria-label={heading}>
          <table>
            <thead><tr>{table[0].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
            <tbody>{table.slice(1).map(([name, ...row]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {row.map((value, i) => <td key={i}>{value}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {steps && <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>}
      {example && (id === 'template' ? <QuoteTemplate text={example} label={copyLabel} /> : <div className="blog-example">{example}</div>)}
      {sources && (
        <div className="blog-sources">
          <span>{labels[locale].sources}</span>
          {sources.map(([name, url]) => <a key={url} href={url}>{name} <ArrowUpRight size={14} aria-hidden /></a>)}
        </div>
      )}
    </section>
  );
}

function Post({ page }: { page: ArticlePage }) {
  const { locale, href, t } = useSite();
  const { topic, summary, sections } = posts[page].content[locale];
  const ui = labels[locale];
  const rental = page === 'blog/remote-mac-mini-checklist';
  const integration = page === 'blog/hong-kong-pdpo-ai' || page === 'blog/gemini-vs-copilot';
  const action = integration ? '/#contact' : rental ? '/mac-rental#rental-plans' : '/enterprise?inquiry=1';
  return (
    <>
      <article>
        <nav className="blog-crumb">
          <a href={href('/')}>{t('home')}</a><span>/</span><a href={href('/blog')}>{t('blog')}</a><span>/</span>{topic}
        </nav>
        <header className="blog-lead">
          <div>
            <h1>{common[locale].title[page]}</h1>
            <p>{summary}</p>
            <div className="blog-meta">
              <a href={href('/about#editorial')} rel="author">{ui.by + ' Tauva Lab'}</a>
              <time dateTime={posts[page].date}>{ui.updated} {posts[page].date}</time>
            </div>
          </div>
          <Cover page={page} eager />
        </header>
        <div className="blog-layout">
          <nav className="blog-toc" aria-label={ui.contents}>
            <strong>{ui.contents}</strong>
            {sections.map(({ id, heading }) => <a key={id} href={'#' + id}>{heading}</a>)}
          </nav>
          <div className="blog-prose">
            {sections.map(section => <Chapter key={section.id} section={section} copyLabel={rental ? ui.checklist : ui.copy} />)}
            {!rental && !integration && <a className="blog-consult mail-fallback" href={'mailto:' + contactEmail}>{ui.consult}</a>}
            <a className="blog-consult" href={href(action)}>
              {integration ? t('contact') : rental ? ui.rent : ui.consult} <ArrowUpRight size={20} aria-hidden />
            </a>
            <div className="blog-sources">
              <a href={href('/about#editorial')}>{ui.editorial}</a>
              <a href={href('/about#corrections')}>{ui.corrections}</a>
            </div>
          </div>
        </div>
      </article>
      <aside className="blog-related">
        <h2>{rental ? ui.other : ui.related}</h2>
        <div className="blog-grid">
          {posts[page].related.map(key => <Card key={key} page={key} />)}
        </div>
      </aside>
    </>
  );
}

export function BlogSite({ page }: { page: BlogPage }) {
  return (
    <>
      <Header page={page} />
      <main id="main" tabIndex={-1} className="tv-main blog">
        <div className="blog-wrap">
          {page === 'blog' ? <BlogIndex /> : <Post page={page} />}
        </div>
      </main>
      <Footer />
    </>
  );
}
