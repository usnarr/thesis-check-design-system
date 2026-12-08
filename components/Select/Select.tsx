import { cx } from '../utils';
import { Icon } from '../Icon/Icon';
import { FieldNotes, describedBy, useFieldIds } from '../field';

export interface SelectOption {
  value: string;
  label: string;
  /** Shown under the field while this option is selected. */
  help?: string;
}

export interface SelectProps {
  label: string;
  /** An empty string is no selection. A value that is not in `options` shows as an extra option. */
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  /** The text of the empty choice. */
  placeholder?: string;
  error?: string;
  required?: boolean;
  className?: string;
}

export function Select({ label, value, onChange, options, placeholder = 'Choose an option', error, required, className }: SelectProps) {
  const ids = useFieldIds();
  const selected = options.find((o) => o.value === value);
  const help = selected?.help;
  return (
    <div className={cx('tc', 'tc-field', className)}>
      <label className="tc-field-label" htmlFor={ids.control}>
        {label}
        {required && <span className="tc-field-req">Required</span>}
      </label>
      <div className="tc-select">
        <select
          id={ids.control}
          className="tc-field-box"
          value={value}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(ids, help, error)}
          onChange={(e) => onChange(e.target.value)}
        >
          {!selected && value === '' && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {!selected && value !== '' && <option value={value}>{value}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <Icon name="chevronDown" className="tc-select-chevron" />
      </div>
      <FieldNotes ids={ids} help={help} error={error} />
    </div>
  );
}
