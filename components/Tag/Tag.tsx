import type { ReactNode } from 'react';
import { cx } from '../utils';
import { Icon } from '../Icon/Icon';

export interface TagProps {
  children?: ReactNode;
  selected?: boolean;
  count?: number;
  onClick?: () => void;
  onRemove?: () => void;
  className?: string;
}

export function Tag({ children, selected, count, onClick, onRemove, className }: TagProps) {
  const interactive = !!onClick || selected != null;
  const inner = (
    <>
      {children}
      {count != null && <span className="tc-tag-count">{count}</span>}
      {onRemove && (
        <button type="button" className="tc-tag-x" onClick={onRemove} aria-label={`Remove filter: ${typeof children === 'string' ? children : ''}`}>
          <Icon name="close" size={14} />
        </button>
      )}
    </>
  );
  const cls = cx('tc', 'tc-tag', selected && 'is-selected', className);
  if (interactive && !onRemove) {
    return (
      <button type="button" className={cls} aria-pressed={!!selected} onClick={onClick}>
        {inner}
      </button>
    );
  }
  return <span className={cls}>{inner}</span>;
}
