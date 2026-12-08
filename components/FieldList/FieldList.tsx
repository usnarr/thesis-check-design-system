import { Children, isValidElement, type ReactNode } from 'react';
import { cx } from '../utils';
import { Button } from '../Button/Button';

export interface FieldListProps {
  label: string;
  /** The remove buttons stop at this count. */
  min?: number;
  /** The add button stops at this count. */
  max?: number;
  /** One input per entry, for example `TextArea` elements with a `key`. */
  children?: ReactNode;
  onAdd: () => void;
  onRemove: (index: number) => void;
  addLabel?: string;
  className?: string;
}

export function FieldList({ label, min = 0, max, children, onAdd, onRemove, addLabel = 'Add an entry', className }: FieldListProps) {
  const items = Children.toArray(children);
  const count = items.length;
  return (
    <fieldset className={cx('tc', 'tc-field', 'tc-fieldlist', className)}>
      <legend className="tc-field-label">
        {label}
        <span className="tc-field-count data">{max != null ? `${count} of ${max}` : count}</span>
      </legend>
      {count > 0 && (
        <ol className="tc-fieldlist-items">
          {items.map((child, i) => (
            <li key={isValidElement(child) && child.key != null ? child.key : i} className="tc-fieldlist-item">
              <div className="tc-fieldlist-input">{child}</div>
              <Button variant="quiet" size="sm" icon="close" aria-label={`Remove entry ${i + 1}`} disabled={count <= min} onClick={() => onRemove(i)} />
            </li>
          ))}
        </ol>
      )}
      <Button className="tc-fieldlist-add" size="sm" icon="plus" disabled={max != null && count >= max} onClick={onAdd}>
        {addLabel}
      </Button>
    </fieldset>
  );
}
