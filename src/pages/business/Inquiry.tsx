import { signal } from '../../interactions';
import { useEffect, useRef, useState, type FormEvent, type ReactNode, type Ref } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { contactEmail, useSite } from '../../i18n';
import type { Pair } from './shared';
import { Draft, draftCopy } from '../../components/EmailDraft';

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

export default function Inquiry({ back, title, subject, intro, children, fields, formRef, draft }: InquiryProps) {
  const { locale, href, t } = useSite();
  const copy = draftCopy[locale];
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
