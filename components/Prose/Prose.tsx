import type { ReactNode } from 'react';
import { cx } from '../utils';
import { Tag } from '../Tag/Tag';

export interface ProseProps {
  title: string;
  /** Plain text. A blank line starts a paragraph. */
  body: string;
  tag?: string;
  /** Called with `n` when the user clicks a citation mark `[n]`. Without it, the marks stay plain text. */
  onCite?: (n: number) => void;
  className?: string;
}

function withCitations(text: string, onCite?: (n: number) => void): ReactNode {
  if (!onCite) return text;
  // split with a capture group puts each cited number at an odd index.
  return text.split(/\[(\d+)\]/).map((part, i) => {
    if (i % 2 === 0) return part;
    const n = Number(part);
    return (
      <button key={i} type="button" className="tc-cite" aria-label={`Source ${n}`} onClick={() => onCite(n)}>
        [{n}]
      </button>
    );
  });
}

export function Prose({ title, body, tag, onCite, className }: ProseProps) {
  const paragraphs = body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return (
    <section className={cx('tc', 'tc-prose', className)}>
      <div className="tc-prose-head">
        <h3 className="tc-prose-title">{title}</h3>
        {tag && <Tag>{tag}</Tag>}
      </div>
      {paragraphs.map((p, i) => (
        <p key={i} className="tc-prose-p">
          {withCitations(p, onCite)}
        </p>
      ))}
    </section>
  );
}
