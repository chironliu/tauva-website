import { Plus } from 'lucide-react';
import { useSite } from '../i18n';
import { faq } from '../i18n/faq';

export function Questions({ page }: { page: '' | 'finance' }) {
  const { locale } = useSite();
  const copy = faq[locale];
  return (
    <section className="tv-band ai-questions" id="faq">
      <h2>{copy.title}</h2>
      <div>
        {copy[page || 'home'].map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<Plus size={20} aria-hidden /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
