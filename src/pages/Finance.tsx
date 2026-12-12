import CoreSolutions from '../components/CoreSolutions';
import InteractiveTerminal from '../components/InteractiveTerminal';
import TechStack from '../components/TechStack';
import HongKongAdvantage from '../components/HongKongAdvantage';
import { useSite } from '../i18n';

export default function Finance() {
  const { t } = useSite();
  return <>
    <h1 className="sr-only">{t('finance')}</h1>
    <CoreSolutions />
    <InteractiveTerminal />
    <TechStack />
    <HongKongAdvantage />
  </>;
}
