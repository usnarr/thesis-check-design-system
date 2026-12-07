import { cx } from '../utils';
import { Icon } from '../Icon/Icon';

export interface CallBadgeProps {
  call: 'enter' | 'wait' | 'avoid';
  /** `reviewed` is a call the judge has closed. `base` is the first call. */
  kind?: 'base' | 'reviewed';
  className?: string;
}

const CALL = {
  enter: { icon: 'enter', word: 'Enter' },
  wait: { icon: 'wait', word: 'Wait' },
  avoid: { icon: 'avoid', word: 'Avoid' },
} as const;

export function CallBadge({ call, kind = 'base', className }: CallBadgeProps) {
  const c = CALL[call];
  return (
    <span className={cx('tc', 'tc-call', `tc-call-${kind}`, className)}>
      <Icon name={c.icon} />
      {c.word}
      <span className="tc-call-kind">{kind}</span>
    </span>
  );
}
