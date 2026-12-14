import { useSite } from '../../i18n';
import { placeNames } from '../../i18n/locations';

// Country-level markers on the Pacific-centred basemap. They do not specify facility addresses.
const markers = [
  { id: 'hk', x: 214, y: 240, line: 'L290 136H324', tx: 340, ty: 147 },
  { id: 'vn', x: 194, y: 261, line: 'L129 187V159', tx: 27, ty: 141 },
  { id: 'my', x: 174, y: 305, line: 'L112 386V425', tx: 41, ty: 473 },
  { id: 'ph', x: 241, y: 274, line: 'L296 333H318', tx: 334, ty: 346 },
  { id: 'mx', x: 693, y: 235, line: 'L626 215H589', tx: 574, ty: 227 },
  { id: 'br', x: 853, y: 352, line: 'L765 443H725', tx: 709, ty: 455 },
] as const;

export function PresenceMap() {
  const { locale, t } = useSite();
  const names = placeNames[locale];
  return (
    <svg className="tv-map" role="img" viewBox="0 0 1000 620"
      aria-label={markers.map(({ id }) => id === 'hk' ? t('hq') : names[id]).join(' · ')}>
      <image href="/sites/home/pacific.svg" width="1000" height="620" />
      {markers.map(({ id, x, y, line, tx, ty }) => (
        <g key={id} data-region={id}>
          <path d={'M' + x + ' ' + y + line} fill="none" stroke="currentColor" strokeWidth="2.5" />
          <circle cx={x} cy={y} r={id === 'hk' ? 22 : 16} fill="currentColor" fillOpacity=".2" />
          <circle cx={x} cy={y} r={id === 'hk' ? 11 : 8} fill="currentColor" stroke="#0b2118" strokeWidth="3" />
          <text x={tx} y={ty} textAnchor={id === 'mx' || id === 'br' ? 'end' : 'start'}>{names[id]}</text>
        </g>
      ))}
    </svg>
  );
}
