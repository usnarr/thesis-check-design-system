import { cx } from '../utils';

export interface CostStatProps {
  label: string;
  value: string | number;
  unit?: string;
  sub?: string;
  className?: string;
}

export function CostStat({ label, value, unit, sub, className }: CostStatProps) {
  return (
    <dl className={cx('tc', 'tc-stat', className)}>
      <dt>{label}</dt>
      <dd className="tc-stat-value">
        {value}
        {unit && <small>{unit}</small>}
      </dd>
      {sub && <dd className="tc-stat-sub">{sub}</dd>}
    </dl>
  );
}
