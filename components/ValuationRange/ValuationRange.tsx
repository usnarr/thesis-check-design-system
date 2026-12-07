import { cx } from '../utils';

export interface ValuationModel {
  name: string;
  low: number;
  high: number;
  mid?: number;
}

export interface ValuationRangeProps {
  price: number;
  models: ValuationModel[];
  unit?: string;
  className?: string;
}

export function ValuationRange({ price, models, unit, className }: ValuationRangeProps) {
  const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 }) + (unit ? ` ${unit}` : '');
  const lo = Math.min(price, ...models.map((m) => m.low));
  const hi = Math.max(price, ...models.map((m) => m.high));
  const pad = (hi - lo || 1) * 0.06;
  const min = lo - pad;
  const span = hi + pad - min;
  const pct = (v: number) => ((v - min) / span) * 100;
  const pricePct = pct(price);

  return (
    <div className={cx('tc', 'tc-range', className)}>
      <div className="tc-range-row tc-range-head">
        <span />
        <div className="tc-range-track tc-range-axis">
          <span className={cx('tc-range-price-label data', pricePct > 70 && 'is-right')} style={{ left: `${pricePct}%` }}>
            Price {fmt(price)}
          </span>
        </div>
        <span />
      </div>
      <ul className="tc-range-list">
        {models.map((m, i) => (
          <li key={i} className="tc-range-row" aria-label={`${m.name}: ${fmt(m.low)} to ${fmt(m.high)}${m.mid != null ? `, mid ${fmt(m.mid)}` : ''}`}>
            <span className="tc-range-name">{m.name}</span>
            <div className="tc-range-track" aria-hidden="true">
              <span className="tc-range-bar" style={{ left: `${pct(m.low)}%`, width: `${pct(m.high) - pct(m.low)}%` }} />
              {m.mid != null && <span className="tc-range-mid" style={{ left: `${pct(m.mid)}%` }} />}
              <span className="tc-range-price" style={{ left: `${pricePct}%` }} />
            </div>
            <span className="tc-range-values data" aria-hidden="true">
              {fmt(m.low)} to {fmt(m.high)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
