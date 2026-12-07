import { cx } from '../utils';
import { Icon } from '../Icon/Icon';

export type CheckStatusValue = 'supported' | 'refuted' | 'unknown' | 'untestable';

export interface CheckStatusProps {
  status: CheckStatusValue;
  /** Show the word. When false the word stays in the DOM for screen readers. */
  label?: boolean;
  size?: number;
  className?: string;
}

const STATUS: Record<CheckStatusValue, { icon: string; word: string }> = {
  supported: { icon: 'check', word: 'Supported' },
  refuted: { icon: 'cross', word: 'Refuted' },
  unknown: { icon: 'help', word: 'Unknown' },
  untestable: { icon: 'untestable', word: 'Untestable' },
};

export function CheckStatus({ status, label = true, size = 14, className }: CheckStatusProps) {
  const s = STATUS[status];
  return (
    <span className={cx('tc', 'tc-status', `tc-status-${status}`, className)} title={label ? undefined : s.word}>
      <Icon name={s.icon} size={size} />
      <span className={label ? undefined : 'tc-sr'}>{s.word}</span>
    </span>
  );
}
