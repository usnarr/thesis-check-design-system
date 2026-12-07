import { cx } from '../utils';

export interface TierTagProps {
  tier: 1 | 2 | 3;
  status: 'confirmed' | 'reported' | 'rumour';
  className?: string;
}

const WORD = { confirmed: 'Confirmed', reported: 'Reported', rumour: 'Rumour' } as const;

export function TierTag({ tier, status, className }: TierTagProps) {
  return (
    <span className={cx('tc', 'tc-tag', 'tc-tier', `tc-tier-${tier}`, className)}>
      <span className="tc-tier-no">Tier {tier}</span>
      {WORD[status]}
    </span>
  );
}
