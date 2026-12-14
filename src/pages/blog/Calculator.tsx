import { useInteractive } from './useInteractive';
import { useState } from 'react';
import { useSite } from '../../i18n';
import { defaults, estimate, fields } from './budget';

const copy = {
  'zh-HK': {
    people: '團隊人數', requests: '每人每日請求次數', days: '每月工作天數',
    input: '平均輸入 Token／次', output: '平均輸出 Token／次',
    inputPrice: '輸入單價（US$／百萬）', outputPrice: '輸出單價（US$／百萬）',
    total: '預計每月費用', calls: '每月請求', prompt: '輸入費', completion: '輸出費', reset: '還原示例',
    error: '請在每一欄填寫有效的非負數。人數及天數須為整數，每月最多 31 天。',
    offline: '啟用 JavaScript 可調整用量。下方公式可供手動計算。',
  },
  'zh-CN': {
    people: '团队人数', requests: '每人每日请求次数', days: '每月工作天数',
    input: '平均输入 Token／次', output: '平均输出 Token／次',
    inputPrice: '输入单价（US$／百万）', outputPrice: '输出单价（US$／百万）',
    total: '预计每月费用', calls: '每月请求', prompt: '输入费', completion: '输出费', reset: '恢复示例',
    error: '请在每一栏填写有效的非负数。人数及天数须为整数，每月最多 31 天。',
    offline: '启用 JavaScript 可调整用量。下方公式可供手动计算。',
  },
  en: {
    people: 'Team size', requests: 'Calls per person per day', days: 'Workdays per month',
    input: 'Input tokens per call', output: 'Output tokens per call',
    inputPrice: 'Input US$ per million', outputPrice: 'Output US$ per million',
    total: 'Estimated monthly cost', calls: 'Monthly calls', prompt: 'Input cost', completion: 'Output cost', reset: 'Reset example',
    error: 'Use a non-negative number in each field. Enter whole numbers for people and days, with at most 31 days.',
    offline: 'Enable JavaScript to edit usage or calculate it manually with the formula below.',
  },
};

const number = new Intl.NumberFormat('en-US');
const usd = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function money(value: number) {
  return value > 0 && value < 0.01 ? '< US$0.01' : 'US$' + usd.format(value);
}

export function Calculator() {
  const { locale } = useSite();
  const labels = copy[locale];
  const ready = useInteractive();
  const [values, setValues] = useState(defaults);
  const result = estimate(values);
  return (
    <div className="blog-calculator">
      <noscript>{labels.offline}</noscript>
      <div className="blog-fields">
        {fields.map(key => {
          const whole = key === 'people' || key === 'days';
          return (
            <label key={key}>
              {labels[key]}
              <input disabled={!ready} type="number" name={key} min={0} max={key === 'days' ? 31 : undefined}
                inputMode={whole ? 'numeric' : 'decimal'} step={whole ? 1 : 'any'} required
                value={values[key]} onChange={event => setValues({ ...values, [key]: event.target.value })} />
            </label>
          );
        })}
      </div>
      <output aria-live="polite">
        {result ? (
          <>
            <span>{labels.total}<strong>{money(result.total)}</strong></span>
            <span>{labels.calls}<b>{number.format(result.calls)}</b></span>
            <span>{labels.prompt}<b>{money(result.prompt)}</b></span>
            <span>{labels.completion}<b>{money(result.completion)}</b></span>
          </>
        ) : <span>{labels.error}</span>}
      </output>
      <button type="button" disabled={!ready} onClick={() => setValues(defaults)}>{labels.reset}</button>
    </div>
  );
}
