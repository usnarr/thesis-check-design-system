import { useId } from 'react';
import { cx } from '../utils';

export interface SegmentedControlProps<T extends string = string> {
  label: string;
  value: T;
  onChange: (value: T) => void;
  /** Two to four options. */
  options: { value: T; label: string }[];
  className?: string;
}

export function SegmentedControl<T extends string = string>({ label, value, onChange, options, className }: SegmentedControlProps<T>) {
  const name = useId();
  return (
    <fieldset className={cx('tc', 'tc-field', className)}>
      <legend className="tc-field-label">{label}</legend>
      <div className="tc-seg">
        {options.map((o) => (
          <label key={o.value} className="tc-seg-opt">
            <input type="radio" className="tc-sr" name={name} value={o.value} checked={o.value === value} onChange={() => onChange(o.value)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
