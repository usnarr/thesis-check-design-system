import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cx } from '../utils';
import { Icon } from '../Icon/Icon';
import { CheckStatus, type CheckStatusValue } from '../CheckStatus/CheckStatus';

export interface ClaimRowProps {
  type: string;
  text: string;
  /** Without a status, the row shows no `CheckStatus`, for example before the check runs. */
  status?: CheckStatusValue;
  observed?: string;
  expected?: string;
  testable?: boolean;
  whyNot?: string;
  /** One line under the text, visible while the row is closed. */
  note?: string;
  addedBy?: 'user' | 'judge';
  /** Controls at the right of the head, outside the disclosure button. */
  actions?: ReactNode;
  /** Evidence. The row opens and closes it. */
  children?: ReactNode;
  className?: string;
}

const ARRIVED_MS = 1600;

export function ClaimRow({ type, text, status, observed, expected, testable = true, whyNot, note, addedBy, actions, children, className }: ClaimRowProps) {
  const [open, setOpen] = useState(false);
  const [arrived, setArrived] = useState(false);
  const previous = useRef(status);
  const panelId = useId();
  const expandable = children != null && children !== false;

  useEffect(() => {
    if (previous.current === status) return;
    previous.current = status;
    if (status == null) return;
    setArrived(true);
    const timer = setTimeout(() => setArrived(false), ARRIVED_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const head = (
    <>
      <span className="tc-claim-chevron">{expandable && <Icon name={open ? 'chevronDown' : 'chevronRight'} />}</span>
      <span className="tc-claim-body">
        <span className="tc-claim-meta">
          <span>{type}</span>
          {addedBy && <span>{addedBy === 'judge' ? 'Added by judge' : 'Added by you'}</span>}
        </span>
        <span className="tc-claim-text">{text}</span>
        {(observed != null || expected != null) && (
          <span className="tc-claim-figs data">
            {observed != null && <span>Observed {observed}</span>}
            {expected != null && <span>Expected {expected}</span>}
          </span>
        )}
        {!testable && whyNot && <span className="tc-claim-why">Not testable: {whyNot}</span>}
        {note && <span className="tc-claim-note">{note}</span>}
      </span>
      {status && <CheckStatus status={status} />}
    </>
  );

  return (
    <div className={cx('tc', 'tc-claim', open && 'is-open', arrived && 'is-arrived', className)}>
      <div className="tc-claim-top">
        {expandable ? (
          <button type="button" className="tc-claim-head" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
            {head}
          </button>
        ) : (
          <div className="tc-claim-head">{head}</div>
        )}
        {actions != null && actions !== false && <div className="tc-claim-actions">{actions}</div>}
      </div>
      {expandable && (
        <div id={panelId} className="tc-claim-panel" hidden={!open}>
          {children}
        </div>
      )}
    </div>
  );
}
