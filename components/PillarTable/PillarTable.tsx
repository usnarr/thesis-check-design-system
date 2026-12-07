import { cx } from '../utils';
import { CheckStatus, type CheckStatusValue } from '../CheckStatus/CheckStatus';

export interface Pillar {
  name: string;
  status: CheckStatusValue;
  summary: string;
}

export interface PillarTableProps {
  pillars: Pillar[];
  className?: string;
}

export function PillarTable({ pillars, className }: PillarTableProps) {
  return (
    <table className={cx('tc', 'tc-pillars', className)}>
      <thead>
        <tr>
          <th scope="col">Pillar</th>
          <th scope="col">Status</th>
          <th scope="col">Summary</th>
        </tr>
      </thead>
      <tbody>
        {pillars.map((p, i) => (
          <tr key={i}>
            <th scope="row" className="tc-pillar-name">
              {p.name}
            </th>
            <td className="tc-pillar-status">
              <CheckStatus status={p.status} />
            </td>
            <td className="tc-pillar-summary">{p.summary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
