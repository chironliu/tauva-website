import { useState } from 'react';
import { Copy, Mail } from 'lucide-react';
import { contactEmail, useSite, type Locale } from '../i18n';
import { signal } from '../interactions';

export const draftCopy = {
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

export function Draft({ body, subject }: { body: string; subject: string }) {
  const { locale } = useSite();
  const copy = draftCopy[locale];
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
