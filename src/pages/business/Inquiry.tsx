import { signal } from '../../interactions';
import { useEffect, useRef, useState, type FormEvent, type ReactNode, type Ref } from 'react';
import { ArrowLeft, ArrowUpRight, Copy, Mail } from 'lucide-react';
import { contactEmail, useSite, type Locale } from '../../i18n';
import type { Pair } from './shared';

const translations = {
  'zh-CN': {
    required: '必填', multiple: '可多选', preview: '生成邮件草稿', privacy: '隐私政策',
    invalid: '请检查此项', note: '资料仅用于合作沟通，请在邮件应用中确认并发送。',
    draft: '邮件草稿', copy: '复制正文', copied: '已复制', manual: '请选取上方正文手动复制。',
    open: '打开邮件应用', long: '正文较长，请复制后粘贴至邮件应用。',
  },
  'zh-HK': {
    required: '必填', multiple: '可選多項', preview: '建立電郵草稿', privacy: '私隱政策',
    invalid: '請檢查此項', note: '資料僅供合作洽談使用，請在電郵應用程式確認並傳送。',
    draft: '電郵草稿', copy: '複製內文', copied: '已複製', manual: '請選取上方內文手動複製。',
    open: '開啟電郵應用程式', long: '內文較長，請複製後貼至電郵應用程式。',
  },
  en: {
    required: 'Required', multiple: 'Select all that apply', preview: 'Prepare email draft', privacy: 'Privacy policy',
    invalid: 'Please check this field', note: 'Your details are for this inquiry. Review and send the draft in your email app.',
    draft: 'Email draft', copy: 'Copy message', copied: 'Copied', manual: 'Select the message above and copy it manually.',
    open: 'Open email app', long: 'This draft is long. Copy the message and paste it into your email app.',
  },
} satisfies Record<Locale, Record<string, string>>;

export interface Field {
  name: string;
  label: string;
  type: 'text' | 'email' | 'textarea' | 'radio' | 'checkbox' | 'contact';
  options?: string[];
  hint?: string;
  optional?: boolean;
}

interface InquiryProps {
  back: Pair;
  title: string;
  subject: string;
  intro: string;
  children?: ReactNode;
  fields: Field[];
  formRef?: Ref<HTMLFormElement>;
  draft?: FormData;
}

function Draft({ body, subject }: { body: string; subject: string }) {
  const { locale } = useSite();
  const copy = translations[locale];
  const [status, setStatus] = useState('');
  const address = `mailto:${contactEmail}?subject=${encodeURIComponent('Tauva | ' + subject)}`;
  const mailto = address + '&body=' + encodeURIComponent(body);
  const long = mailto.length > 1900;

  async function copyText() {
    try {
      await navigator.clipboard.writeText(body);
      signal('draft_copied');
      setStatus(copy.copied);
    } catch {
      setStatus(copy.manual);
    }
  }

  return (
    <div className="inq-draft">
      <h3>{copy.draft} · {contactEmail}</h3>
      <textarea aria-label={copy.draft} readOnly value={body} rows={7} onFocus={e => e.target.select()} />
      {long && <p>{copy.long}</p>}
      <div className="biz-actions">
        <button type="button" className="biz-btn" onClick={copyText}><Copy size={15} />{copy.copy}</button>
        <a className="biz-btn" href={long ? address : mailto}><Mail size={15} />{copy.open}</a>
      </div>
      <span role="status">{status}</span>
    </div>
  );
}

export default function Inquiry({ back, title, subject, intro, children, fields, formRef, draft }: InquiryProps) {
  const { locale, href, t } = useSite();
  const copy = translations[locale];
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const preview = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  function onEdit() {
    if (!started.current) {
      signal('inquiry_start');
      started.current = true;
    }
    setBody('');
    setError('');
  }
  useEffect(() => { setBody(''); }, [locale]);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const lines = [subject];
    for (const field of fields) {
      const value = data.getAll(field.name)
        .map(item => field.options ? field.options[Number(item)] : String(item))
        .join(', ').trim();
      const input = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${field.name}"]`);
      const badContact = field.type === 'contact' && !/^([^\s@]+@[^\s@]+\.[^\s@]+|\+?(?=(?:[() -]*\d){6,})[\d() -]{6,25})$/.test(value);
      if ((!field.optional && !value) || badContact || input?.validity.typeMismatch) {
        setError(field.name);
        input?.focus({ preventScroll: true });
        input?.closest('fieldset')?.scrollIntoView({ block: 'center' });
        return;
      }
      if (value) lines.push(`${field.label}\n${value}`);
    }
    signal('draft_prepared');
    setBody(lines.join('\n\n'));
    requestAnimationFrame(() => {
      preview.current?.focus({ preventScroll: true });
      preview.current?.scrollIntoView({ block: 'center' });
    });
  }

  return (
    <div className="biz inq">
      <a href={back[1]} className="inq-back"><ArrowLeft size={18} />{back[0]}</a>
      <div className="inq-columns">
        <div>
          <p>{subject}</p>
          <h1>{title}</h1>
          <p className="inq-intro">{intro}</p>
          <div className="inq-note">
            <p>{copy.note}</p>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            <a className="biz-btn" href={href('/monitor')}>{t('history')}<ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div>
          {children}
          <form ref={formRef} noValidate onSubmit={prepare} onChange={onEdit}>
            {fields.map(({ label, name, type, options, hint, optional }) => {
              const props = {
                name, id: 'inq-' + name, required: !optional && type !== 'checkbox',
                'aria-invalid': error === name, 'aria-describedby': error === name ? 'inq-error' : undefined,
              };
              return (
                <fieldset key={name} className={error === name ? 'inq-error' : ''}>
                  <legend>
                    <label htmlFor={options ? undefined : props.id}>{label}</label>
                    {!optional && <small> * {copy.required}</small>}
                    {type === 'checkbox' && <small> · {copy.multiple}</small>}
                  </legend>
                  {options ? (
                    <div className={options.length > 3 ? 'inq-options inq-multi' : 'inq-options'}>
                      {options.map((value, i) => (
                        <label key={i}>
                          <input {...props} id={props.id + i} type={type} value={i}
                            defaultChecked={draft?.getAll(name).includes(String(i))} /> {value}
                        </label>
                      ))}
                    </div>
                  ) : type === 'textarea' ? (
                    <textarea {...props} rows={4} maxLength={5000} placeholder={hint} defaultValue={String(draft?.get(name) ?? '')} />
                  ) : (
                    <input {...props} type={type === 'contact' ? 'text' : type} maxLength={200} defaultValue={String(draft?.get(name) ?? '')}
                      autoComplete={type === 'email' ? 'email' : name === 'company' ? 'organization' : undefined} placeholder={hint} />
                  )}
                  {error === name && <span role="alert" id="inq-error">{copy.invalid}</span>}
                </fieldset>
              );
            })}
            <button type="submit" className="biz-btn">{copy.preview}</button>
            <p className="inq-disclosure">{copy.note} <a href={href('/privacy')}>{copy.privacy}</a></p>
          </form>
          <div ref={preview} tabIndex={-1}>{body && <Draft body={body} subject={subject} />}</div>
        </div>
      </div>
    </div>
  );
}
