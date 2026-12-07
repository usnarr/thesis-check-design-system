import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../utils';
import { Icon, type IconProps } from '../Icon/Icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'quiet';
  size?: 'sm' | 'md' | 'touch';
  icon?: IconProps['name'];
  iconRight?: IconProps['name'];
}

export function Button({ variant = 'secondary', size = 'md', icon, iconRight, children, className, ...rest }: ButtonProps) {
  const iconOnly = !!icon && !children;
  return (
    <button
      type="button"
      {...rest}
      className={cx('tc', 'tc-btn', `tc-btn-${variant}`, size === 'sm' && 'tc-btn-sm', size === 'touch' && 'tc-btn-touch', iconOnly && 'tc-btn-icon', className)}
    >
      {icon && <Icon name={icon} />}
      {children}
      {iconRight && <Icon name={iconRight} />}
    </button>
  );
}
