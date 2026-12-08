import { cx } from '../utils';
import { FieldNotes, describedBy, useFieldIds } from '../field';

export interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'number';
  help?: string;
  error?: string;
  required?: boolean;
  className?: string;
}

export function TextField({ label, value, onChange, type = 'text', help, error, required, className }: TextFieldProps) {
  const ids = useFieldIds();
  return (
    <div className={cx('tc', 'tc-field', className)}>
      <label className="tc-field-label" htmlFor={ids.control}>
        {label}
        {required && <span className="tc-field-req">Required</span>}
      </label>
      <input
        id={ids.control}
        className={cx('tc-field-box', type === 'number' && 'is-number')}
        type={type}
        value={value}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(ids, help, error)}
        onChange={(e) => onChange(e.target.value)}
      />
      <FieldNotes ids={ids} help={help} error={error} />
    </div>
  );
}
