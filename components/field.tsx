import { useId, type ReactNode } from 'react';
import { Icon } from './Icon/Icon';

export interface FieldIds {
  control: string;
  help: string;
  error: string;
}

export function useFieldIds(): FieldIds {
  const id = useId();
  return { control: `${id}-control`, help: `${id}-help`, error: `${id}-error` };
}

export function describedBy(ids: FieldIds, help?: ReactNode, error?: string): string | undefined {
  return [help ? ids.help : null, error ? ids.error : null].filter(Boolean).join(' ') || undefined;
}

export function FieldNotes({ ids, help, error }: { ids: FieldIds; help?: ReactNode; error?: string }) {
  return (
    <>
      {help && (
        <p id={ids.help} className="tc-field-help">
          {help}
        </p>
      )}
      {error && (
        <p id={ids.error} className="tc-field-error">
          <Icon name="alert" size={14} />
          {error}
        </p>
      )}
    </>
  );
}
