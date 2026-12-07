import { useState } from 'react';
import { cx } from '../utils';
import { Icon } from '../Icon/Icon';

export interface SearchFieldProps {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  label?: string;
  scope?: string;
  shortcut?: boolean;
  onChange?: (v: string) => void;
  onSubmit?: (v: string) => void;
  onScope?: () => void;
  className?: string;
}

export function SearchField({ value: controlled, defaultValue = '', placeholder = 'Search theses and claims', label = 'Search', scope, shortcut = true, onChange, onSubmit, onScope, className }: SearchFieldProps) {
  const [inner, setInner] = useState(defaultValue);
  const value = controlled ?? inner;
  return (
    <div className={cx('tc', 'tc-search', className)} role="search">
      <Icon name="search" />
      <input
        type="search"
        value={value}
        placeholder={placeholder}
        aria-label={label}
        onChange={(e) => {
          if (controlled == null) setInner(e.target.value);
          onChange?.(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSubmit?.(value);
        }}
      />
      {shortcut && !value && (
        <span className="tc-kbd" aria-hidden="true">
          /
        </span>
      )}
      {scope && (
        <button type="button" className="tc-search-scope" onClick={onScope} aria-label={`Scope: ${scope}`}>
          {scope}
          <Icon name="chevronDown" size={14} />
        </button>
      )}
    </div>
  );
}
