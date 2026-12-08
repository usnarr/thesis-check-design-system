import { cx } from '../utils';
import { Icon } from '../Icon/Icon';

export interface EvidenceLineProps {
  /** What the evidence is, for example a metric name. */
  label: string;
  value?: string;
  source?: string;
  /** With `href`, the source is a link that opens in a new tab. */
  href?: string;
  /** Date the source became public, for example `3 Dec 2026`. */
  knownAt?: string;
  tier?: 1 | 2 | 3;
  className?: string;
}

export function EvidenceLine({ label, value, source, href, knownAt, tier, className }: EvidenceLineProps) {
  const sourceText = source ?? 'Source';
  return (
    <div className={cx('tc', 'tc-evline', className)}>
      <span className="tc-evline-label">{label}</span>
      {value != null && <span className="tc-evline-value data">{value}</span>}
      {href ? (
        <a className="tc-src" href={href} target="_blank" rel="noreferrer noopener" aria-label={`${sourceText}${knownAt ? `, known ${knownAt}` : ''}. Opens in a new tab`}>
          {sourceText}
          <Icon name="external" size={14} />
        </a>
      ) : (
        source && <span className="tc-evidence-src">{source}</span>
      )}
      {knownAt && <span className="tc-evidence-date">Known {knownAt}</span>}
      {tier != null && <span className={cx('tc-tag', 'tc-tier', `tc-tier-${tier}`)}>Tier {tier}</span>}
    </div>
  );
}
