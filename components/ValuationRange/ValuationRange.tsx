import { cx } from '../utils';

export interface ValuationModel {
  name: string;
  /** A model without `low` or `high` has no bar. It shows the name and the note. */
  low?: number;
  high?: number;
  mid?: number;
  note?: string;
}

export interface ValuationRangeProps {
  price: number;
  models: ValuationModel[];
  unit?: string;
  className?: string;
}

type RangedModel = ValuationModel & { low: number; high: number };

const isRanged = (m: ValuationModel): m is RangedModel => m.low != null && m.high != null;

export function ValuationRange({ price, models, unit, className }: ValuationRangeProps) {
  const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 }) + (unit ? ` ${unit}` : '');
  const ranged = models.filter(isRanged);
  const lo = Math.min(price, ...ranged.map((m) => m.low));
  const hi = Math.max(price, ...ranged.map((m) => m.high));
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
        {models.map((m, i) =>
          isRanged(m) ? (
            <li key={i} className="tc-range-row" aria-label={`${m.name}: ${fmt(m.low)} to ${fmt(m.high)}${m.mid != null ? `, mid ${fmt(m.mid)}` : ''}${m.note ? `. ${m.note}` : ''}`}>
              <span className="tc-range-name">
                {m.name}
                {m.note && <span className="tc-range-note">{m.note}</span>}
              </span>
              <div className="tc-range-track" aria-hidden="true">
                <span className="tc-range-bar" style={{ left: `${pct(m.low)}%`, width: `${pct(m.high) - pct(m.low)}%` }} />
                {m.mid != null && <span className="tc-range-mid" style={{ left: `${pct(m.mid)}%` }} />}
                <span className="tc-range-price" style={{ left: `${pricePct}%` }} />
              </div>
              <span className="tc-range-values data" aria-hidden="true">
                {fmt(m.low)} to {fmt(m.high)}
              </span>
            </li>
          ) : (
            <li key={i} className="tc-range-row is-empty">
              <span className="tc-range-name">{m.name}</span>
              {m.note && <span className="tc-range-note">{m.note}</span>}
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
