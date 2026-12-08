import { cx } from '../utils';
import { Icon } from '../Icon/Icon';

export type StepStatus = 'pending' | 'running' | 'done' | 'failed' | 'skipped';

export interface Step {
  key: string;
  label: string;
  status: StepStatus;
  /** Formatted, for example `4.2 s`. */
  duration?: string;
  /** Formatted, for example `$0.0123`. */
  cost?: string;
}

export interface StepListProps {
  steps: Step[];
  className?: string;
}

const STATUS: Record<StepStatus, { icon: string; word: string }> = {
  pending: { icon: 'pending', word: 'Pending' },
  running: { icon: 'running', word: 'Running' },
  done: { icon: 'check', word: 'Done' },
  failed: { icon: 'alert', word: 'Failed' },
  skipped: { icon: 'skip', word: 'Skipped' },
};

export function StepList({ steps, className }: StepListProps) {
  return (
    <ol className={cx('tc', 'tc-steps', className)}>
      {steps.map((s) => (
        <li key={s.key} className={cx('tc-step', `tc-step-${s.status}`)} aria-current={s.status === 'running' ? 'step' : undefined}>
          <span className="tc-step-status">
            <Icon name={STATUS[s.status].icon} />
            {STATUS[s.status].word}
          </span>
          <span className="tc-step-label">{s.label}</span>
          <span className="tc-step-time data">{s.duration}</span>
          <span className="tc-step-cost data">{s.cost}</span>
        </li>
      ))}
    </ol>
  );
}
