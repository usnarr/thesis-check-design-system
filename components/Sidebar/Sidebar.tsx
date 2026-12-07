import { Fragment, type MouseEvent, type ReactNode } from 'react';
import { cx, navigateOnClick } from '../utils';
import { Icon, type IconProps } from '../Icon/Icon';

export interface NavItem {
  label: string;
  icon?: IconProps['name'];
  href?: string;
  current?: boolean;
  count?: number;
  /** One level only. */
  children?: Omit<NavItem, 'children'>[];
}

export interface SidebarProps {
  groups: { label?: string; items: NavItem[] }[];
  brand?: string;
  /** Called for an unmodified primary-button click on a link. Call `preventDefault` to stop the page load. */
  onNavigate?: (href: string, event: MouseEvent<HTMLAnchorElement>) => void;
  /** Rendered at the bottom of the sidebar, for example a theme switch. */
  footer?: ReactNode;
  className?: string;
}

function NavLink({ item, onNavigate }: { item: Omit<NavItem, 'children'>; onNavigate?: SidebarProps['onNavigate'] }) {
  const href = item.href ?? '#';
  return (
    <a href={href} onClick={navigateOnClick(href, onNavigate)} className="tc-nav-item" aria-current={item.current ? 'page' : undefined}>
      {item.icon && <Icon name={item.icon} />}
      {item.label}
      {item.count != null && <span className="tc-nav-count">{item.count}</span>}
    </a>
  );
}

export function Sidebar({ groups, brand = 'ThesisCheck', onNavigate, footer, className }: SidebarProps) {
  return (
    <nav className={cx('tc', 'tc-side', className)} aria-label="Main navigation">
      <div className="tc-brand">
        <Icon name="brand" />
        {brand}
      </div>
      {groups.map((g, gi) => (
        <div key={gi} className="tc-nav-group">
          {g.label && <div className="tc-nav-label">{g.label}</div>}
          {g.items.map((it, ii) => (
            <Fragment key={ii}>
              <NavLink item={it} onNavigate={onNavigate} />
              {it.children && it.children.length > 0 && (
                <div className="tc-nav-sub">
                  {it.children.map((c, ci) => (
                    <NavLink key={ci} item={c} onNavigate={onNavigate} />
                  ))}
                </div>
              )}
            </Fragment>
          ))}
        </div>
      ))}
      {footer && <div className="tc-side-footer">{footer}</div>}
    </nav>
  );
}
