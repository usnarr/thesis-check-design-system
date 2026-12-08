import { cx } from '../utils';
import { FieldNotes, describedBy, useFieldIds } from '../field';

export interface TextAreaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  help?: string;
  error?: string;
  /** Caps the text length and shows a character count. */
  maxLength?: number;
  required?: boolean;
  className?: string;
}

export function TextArea({ label, value, onChange, rows = 3, help, error, maxLength, required, className }: TextAreaProps) {
  const ids = useFieldIds();
  return (
    <div className={cx('tc', 'tc-field', className)}>
      <div className="tc-field-head">
        <label className="tc-field-label" htmlFor={ids.control}>
          {label}
          {required && <span className="tc-field-req">Required</span>}
        </label>
        {maxLength != null && (
          <span className="tc-field-count data" aria-hidden="true">
            {value.length} / {maxLength}
          </span>
        )}
      </div>
      <textarea
        id={ids.control}
        className="tc-field-box tc-textarea"
        rows={rows}
        value={value}
        maxLength={maxLength}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(ids, help, error)}
        onChange={(e) => onChange(e.target.value)}
      />
      <FieldNotes ids={ids} help={help} error={error} />
    </div>
  );
}
