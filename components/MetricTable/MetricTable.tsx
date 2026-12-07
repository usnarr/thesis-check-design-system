import { cx } from '../utils';

export interface MetricRow {
  label: string;
  /** One value per column. `null` shows as "n/m", not meaningful. */
  values: (string | null)[];
  note?: string;
}

export interface MetricTableProps {
  columns: string[];
  rows: MetricRow[];
  /** Header of the label column. */
  labelHeader?: string;
  className?: string;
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
            {columns.map((_, ci) => {
              const v = r.values[ci] ?? null;
              return v === null ? (
                <td key={ci} className="tc-metric-num data is-nm" title="Not meaningful">
                  <span aria-hidden="true">n/m</span>
                  <span className="tc-sr">Not meaningful</span>
                </td>
              ) : (
                <td key={ci} className="tc-metric-num data">
                  {v}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
