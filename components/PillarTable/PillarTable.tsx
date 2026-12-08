import { useId, useState, type ReactNode } from 'react';
import { cx } from '../utils';
import { Icon } from '../Icon/Icon';
import { CheckStatus, type CheckStatusValue } from '../CheckStatus/CheckStatus';

export type PillarState = 'positive' | 'mixed' | 'negative' | 'unknown';

interface PillarBase {
  name: string;
  summary: string;
  /** Detail under the row, for example a signal table. The pillar name opens and closes it. */
  children?: ReactNode;
}

/** A pillar has a `state`, or a claim `status`. Not both. */
export type Pillar = PillarBase & ({ state: PillarState; status?: never } | { status: CheckStatusValue; state?: never });

export interface PillarTableProps {
  pillars: Pillar[];
  className?: string;
}

const STATE: Record<PillarState, { icon: string; word: string }> = {
  positive: { icon: 'plus', word: 'Positive' },
  mixed: { icon: 'mixed', word: 'Mixed' },
  negative: { icon: 'minus', word: 'Negative' },
  unknown: { icon: 'help', word: 'Unknown' },
};

function PillarRow({ pillar }: { pillar: Pillar }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const expandable = pillar.children != null && pillar.children !== false;

  return (
    <>
      <tr className={cx(open && 'is-open')}>
        <th scope="row" className="tc-pillar-name">
          {expandable ? (
            <button type="button" className="tc-pillar-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
              <Icon name={open ? 'chevronDown' : 'chevronRight'} />
              {pillar.name}
            </button>
          ) : (
            pillar.name
          )}
        </th>
        <td className="tc-pillar-status">
          {pillar.state != null ? (
            <span className="tc-pillar-state">
              <Icon name={STATE[pillar.state].icon} size={14} />
              {STATE[pillar.state].word}
            </span>
          ) : (
            <CheckStatus status={pillar.status} />
          )}
        </td>
        <td className="tc-pillar-summary">{pillar.summary}</td>
      </tr>
      {expandable && (
        <tr id={panelId} className="tc-pillar-panel" hidden={!open}>
          <td colSpan={3}>{pillar.children}</td>
        </tr>
      )}
    </>
  );
}

export function PillarTable({ pillars, className }: PillarTableProps) {
  return (
    <table className={cx('tc', 'tc-pillars', className)}>
      <thead>
        <tr>
          <th scope="col">Pillar</th>
          <th scope="col">{pillars.some((p) => p.state != null) ? 'State' : 'Status'}</th>
          <th scope="col">Summary</th>
        </tr>
      </thead>
      <tbody>
        {pillars.map((p, i) => (
          <PillarRow key={i} pillar={p} />
        ))}
      </tbody>
    </table>
  );
}
