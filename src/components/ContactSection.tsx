import { Draft, draftCopy } from './EmailDraft';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { contactEmail, useSite } from '../i18n';
import { signal } from '../interactions';
import { useHome } from './home/messages';

export default function ContactSection() {
  const { t, locale, href } = useSite();
  const copyText = draftCopy[locale];
  const [preview, setPreview] = useState<{ body: string; subject: string } | null>(null);
  const result = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => { setPreview(null); }, [locale]);
  useEffect(() => {
    if (preview) {
      result.current?.focus({ preventScroll: true });
      result.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [preview]);
  const m = useHome();
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<'copied' | 'failed' | null>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }
  function draft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const message = event.currentTarget.querySelector('textarea')!;
    if (!message.value.trim()) {
      message.value = '';
      message.reportValidity();
      return;
    }
    const body = [
      fields.get('message'),
      '',
      m.yourName + ' · ' + fields.get('name'),
      m.email + ' · ' + fields.get('email'),
      fields.get('org') && m.org + ' · ' + fields.get('org'),
    ]
      .filter((line) => line !== null)
      .join('\r\n');
    signal('draft_prepared');
    setPreview({ body, subject: String(fields.get('subject')) });
  }
  return (
    <section className="tv-band tv-contact" id="contact">
      <p className="tv-kicker">{m.talk}</p>
      <h2>{m.question}</h2>
      <p>{m.invitation}</p>
      <div>
        <button
          className="tv-link"
          onClick={() => {
            signal('inquiry_click');
            dialog.current?.showModal();
          }}
        >
          {m.discuss}
          <ArrowUpRight />
        </button>
        <a href={'mailto:' + contactEmail}>{contactEmail}</a>
        <button id="copy-email-btn" aria-label={m.copy} onClick={copy}>
          {status === 'copied' ? <Check size={17} /> : <Copy size={17} />}
        </button>
        <span role="status">{status && m[status]}</span>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="contact-title"
        className="tv-detail"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <form id="consultation-form" onSubmit={draft} onInput={() => {
          if (!started.current) signal('inquiry_start');
          started.current = true;
          setPreview(null);
        }}>
          <button
            className="tv-x"
            type="button"
            aria-label={t('close')}
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
          <h3 id="contact-title">{t('contact')}</h3>
          <label>
            {m.yourName} *<input name="name" autoComplete="name" required maxLength={80} pattern=".*\S.*" />
          </label>
          <label>
            {m.email} *<input type="email" name="email" required autoComplete="email" maxLength={128} />
          </label>
          <label>
            {m.org}
            <input name="org" autoComplete="organization" maxLength={100} />
          </label>
          <label>
            {m.subject}
            <select name="subject">
              {(['ai', 'assistants', 'enterprise', 'mac-rental', 'monitor', 'finance', 'partner'] as const).map((key) => (
                <option key={key}>{t(key)}</option>
              ))}
            </select>
          </label>
          <label>
            {m.message} *<textarea name="message" rows={4} required maxLength={750} />
          </label>
          <small>
            {contactEmail} · {copyText.note} <a href={href('/privacy')}>{copyText.privacy}</a>
          </small>
          <button className="tv-link" type="submit">
            {copyText.preview}
            <ArrowUpRight />
          </button>
          <div ref={result} tabIndex={-1}>{preview && <Draft {...preview} />}</div>
        </form>
      </dialog>
    </section>
  );
}
