import { cx } from '../utils';

export interface DateFieldProps {
  /** ISO date, for example `2026-12-03`. An empty string is no date. */
  value: string;
  onChange: (value: string) => void;
  label: string;
  /** The latest date the user can pick, as an ISO date. */
  max?: string;
  className?: string;
}

export function DateField({ value, onChange, label, max, className }: DateFieldProps) {
  return (
    <label className={cx('tc', 'tc-search', 'tc-date', className)}>
      <span className="tc-date-label">{label}</span>
      <input type="date" value={value} max={max} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
