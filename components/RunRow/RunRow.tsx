import type { MouseEvent } from 'react';
import { cx, navigateOnClick } from '../utils';
import { Icon } from '../Icon/Icon';

export interface RunRowProps {
  runId: string;
  kind: string;
  status: 'running' | 'done' | 'failed';
  startedAt: string;
  costUsd: number;
  tokensIn: number;
  tokensOut: number;
  models: string[];
  href?: string;
  /** Called for an unmodified primary-button click on the link. Call `preventDefault` to stop the page load. */
  onNavigate?: (href: string, event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

const RUN = {
  running: { icon: 'running', word: 'Running' },
  done: { icon: 'check', word: 'Done' },
  failed: { icon: 'alert', word: 'Failed' },
} as const;

const num = (n: number) => n.toLocaleString('en-US');

const money = (usd: number) => (usd !== 0 && Math.abs(usd) < 1 ? usd.toFixed(4) : usd.toFixed(2));

export function RunRow({ runId, kind, status, startedAt, costUsd, tokensIn, tokensOut, models, href, onNavigate, className }: RunRowProps) {
  const s = RUN[status];
  return (
    <div className={cx('tc', 'tc-run', className)}>
      <div>
        <div className="tc-run-id">
          {href ? (
            <a className="tc-link data" href={href} onClick={navigateOnClick(href, onNavigate)}>
              {runId}
            </a>
          ) : (
            <span className="data">{runId}</span>
          )}
          <span className="tc-run-kind">{kind}</span>
        </div>
        <div className="tc-run-meta">{[startedAt, models.join(', ')].filter(Boolean).join(' · ')}</div>
      </div>
      <div className="tc-run-usage data">
        <span>${money(costUsd)}</span>
        <span className="tc-run-tokens">
          {num(tokensIn)} in / {num(tokensOut)} out
        </span>
      </div>
      <span className={cx('tc-run-status', `tc-run-${status}`)}>
        <Icon name={s.icon} />
        {s.word}
      </span>
    </div>
  );
}
