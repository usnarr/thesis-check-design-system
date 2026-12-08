import { cx } from '../utils';

/** A string is a figure. `null` is "n/m", not meaningful. `{ text, state: 'unknown' }` is a value with no data. */
export type MetricValue = string | null | { text: string; state: 'unknown' };

export interface MetricRow {
  label: string;
  /** One value per column. */
  values: MetricValue[];
  note?: string;
}

export interface MetricTableProps {
  columns: string[];
  rows: MetricRow[];
  /** Header of the label column. */
  labelHeader?: string;
  className?: string;
}

function Cell({ value }: { value: MetricValue }) {
  if (value === null) {
    return (
      <td className="tc-metric-num data is-nm" title="Not meaningful">
        <span aria-hidden="true">n/m</span>
        <span className="tc-sr">Not meaningful</span>
      </td>
    );
  }
  if (typeof value === 'object') {
    return <td className="tc-metric-num data is-unknown">{value.text}</td>;
  }
  return <td className="tc-metric-num data">{value}</td>;
}

export function MetricTable({ columns, rows, labelHeader = 'Metric', className }: MetricTableProps) {
  return (
    <table className={cx('tc', 'tc-metrics', className)}>
      <thead>
        <tr>
          <th scope="col">{labelHeader}</th>
          {columns.map((c, i) => (
            <th key={i} scope="col" className="tc-metric-num">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            <th scope="row" className="tc-metric-label">
              {r.label}
              {r.note && <span className="tc-metric-note">{r.note}</span>}
            </th>
            {columns.map((_, ci) => (
              <Cell key={ci} value={r.values[ci] ?? null} />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
