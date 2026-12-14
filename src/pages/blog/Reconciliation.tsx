import { useInteractive } from './useInteractive';
import { useState } from 'react';
import { Download } from 'lucide-react';
import { useSite } from '../../i18n';
import { reconcile, sampleBill } from './reconcile';

const copy = {
  'zh-HK': {
    usage: '用量費', fees: '其他收費', credit: '扣減金額', invoice: '發票金額',
    expected: '應付金額', difference: '發票減應付金額', reset: '還原示例', csv: '下載虛構對賬示例（CSV）',
    hint: '所有金額以美元計，請輸入非負數，最多兩位小數。只在此頁計算。',
  },
  'zh-CN': {
    usage: '用量费', fees: '其他费用', credit: '抵扣金额', invoice: '发票金额',
    expected: '应付金额', difference: '发票减应付金额', reset: '恢复示例', csv: '下载虚构对账示例（CSV）',
    hint: '金额均以美元计，请输入非负数，最多两位小数。仅在本页计算。',
  },
  en: {
    usage: 'Usage', fees: 'Other charges', credit: 'Credits', invoice: 'Invoice total',
    expected: 'Expected total', difference: 'Invoice minus expected', reset: 'Reset example', csv: 'Download sample reconciliation (CSV)',
    hint: 'Enter non-negative amounts in US dollars with up to two decimal places. Calculations stay on this page.',
  },
};

const fields = ['usage', 'fees', 'credit', 'invoice'] as const;
const format = (cents: number) => (cents < 0 ? '−' : '') + 'US$' + (Math.abs(cents) / 100).toFixed(2);

export function Reconciliation() {
  const { locale } = useSite();
  const ui = copy[locale];
  const ready = useInteractive();
  const [values, setValues] = useState(sampleBill);
  const result = reconcile(values);
  // Export only the fixed example. Never serialize visitor-entered amounts.
  const sample = reconcile(sampleBill)!;
  const header = [...fields, 'expected', 'difference'] as const;
  const row = [...fields.map(key => sampleBill[key]), (sample.expected / 100).toFixed(2), (sample.difference / 100).toFixed(2)];
  const csv = '\uFEFF' + header.map(key => ui[key] + ' (USD)').join(',') + '\r\n' + row.join(',') + '\r\n';
  return (
    <>
      <div className="blog-calculator blog-reconcile">
        <div className="blog-fields">
          {fields.map(key => (
            <label key={key}>{ui[key]} (US$)
              <input disabled={!ready} type="number" inputMode="decimal" min="0" step="0.01" required value={values[key]}
                onChange={event => setValues({ ...values, [key]: event.target.value })} />
            </label>
          ))}
        </div>
        <output aria-live="polite">
          {result ? <>
            <span>{ui.expected}<strong>{format(result.expected)}</strong></span>
            <span>{ui.difference}<b>{format(result.difference)}</b></span>
          </> : ui.hint}
        </output>
        <button type="button" disabled={!ready} onClick={() => setValues(sampleBill)}>{ui.reset}</button>
      </div>
      <div className="blog-sources">
        <a data-billing-sample="" href={'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)} download={'tauva-api-sample-' + locale + '.csv'}>
          <Download size={16} aria-hidden />{ui.csv}
        </a>
      </div>
    </>
  );
}
