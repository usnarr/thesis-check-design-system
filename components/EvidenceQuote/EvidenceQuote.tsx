import { cx } from '../utils';
import { Icon } from '../Icon/Icon';

export interface EvidenceQuoteProps {
  quote: string;
  source: string;
  href: string;
  /** Date the source became public, for example `3 Dec 2026`. */
  knownAt: string;
  tier?: 1 | 2 | 3;
  className?: string;
}

export function EvidenceQuote({ quote, source, href, knownAt, tier, className }: EvidenceQuoteProps) {
  return (
    <figure className={cx('tc', 'tc-evidence', className)}>
      <blockquote className="tc-evidence-quote">{`“${quote}”`}</blockquote>
      <figcaption className="tc-evidence-meta">
        <a className="tc-src" href={href} target="_blank" rel="noreferrer noopener" aria-label={`${source}, known ${knownAt}. Opens in a new tab`}>
          {source}
          <Icon name="external" size={14} />
        </a>
        <span className="tc-evidence-date">Known {knownAt}</span>
        {tier != null && <span className={cx('tc-tag', 'tc-tier', `tc-tier-${tier}`)}>Tier {tier}</span>}
      </figcaption>
    </figure>
  );
}
