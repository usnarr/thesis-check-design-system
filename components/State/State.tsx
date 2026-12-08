import { cx } from '../utils';
import { Button } from '../Button/Button';
import { Icon, type IconProps } from '../Icon/Icon';

export interface StateProps {
  kind?: 'empty' | 'error' | 'loading';
  title: string;
  body?: string;
  icon?: IconProps['name'];
  action?: string;
  onAction?: () => void;
  secondary?: string;
  onSecondary?: () => void;
  className?: string;
}

export function State({ kind, title, body, icon, action, onAction, secondary, onSecondary, className }: StateProps) {
  const err = kind === 'error';
  const loading = kind === 'loading';
  return (
    <div className={cx('tc', 'tc-state', err && 'is-error', loading && 'is-loading', className)} role={err ? 'alert' : 'status'} aria-busy={loading || undefined}>
      <span className="tc-state-ico">
        <Icon name={icon ?? (err ? 'alert' : loading ? 'running' : 'search')} size={20} />
      </span>
      <p className="tc-state-title">{title}</p>
      {body && <p className="tc-state-body">{body}</p>}
      {(action || secondary) && (
        <div className="tc-state-actions">
          {action && (
            <Button variant="primary" onClick={onAction}>
              {action}
            </Button>
          )}
          {secondary && (
            <Button variant="quiet" onClick={onSecondary}>
              {secondary}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
