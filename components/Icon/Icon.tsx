import { cx } from '../utils';

type Shape = [tag: 'circle' | 'path' | 'rect', attrs: Record<string, string | number>];

const FILL = { fill: 'currentColor', stroke: 'none' };

const PATHS = {
  search: [['circle', { cx: 7, cy: 7, r: 4.5 }], ['path', { d: 'M10.5 10.5L14 14' }]],
  check: [['path', { d: 'M3.5 8.5l3 3 6-7' }]],
  cross: [['path', { d: 'M4.5 4.5l7 7M11.5 4.5l-7 7' }]],
  help: [['circle', { cx: 8, cy: 8, r: 6 }], ['path', { d: 'M6.4 6.3a1.7 1.7 0 1 1 2.4 1.6c-.5.2-.8.6-.8 1.1v.3' }], ['circle', { cx: 8, cy: 11.2, r: 0.6, ...FILL }]],
  untestable: [['circle', { cx: 8, cy: 8, r: 5, strokeDasharray: '2.2 2.2' }]],
  enter: [['path', { d: 'M3 8h9M8.5 4.5L12 8l-3.5 3.5' }]],
  wait: [['circle', { cx: 8, cy: 8, r: 6 }], ['path', { d: 'M8 4.8V8l2.2 1.4' }]],
  avoid: [['circle', { cx: 8, cy: 8, r: 6 }], ['path', { d: 'M3.8 3.8l8.4 8.4' }]],
  running: [['circle', { cx: 8, cy: 8, r: 6, strokeDasharray: '28 10' }]],
  open: [['circle', { cx: 8, cy: 8, r: 5.5 }]],
  external: [['path', { d: 'M9 3h4v4M13 3L7.5 8.5' }], ['path', { d: 'M11 9.5V12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2.5' }]],
  bell: [['path', { d: 'M4 11V7.2a4 4 0 0 1 8 0V11l1 1.2H3z' }], ['path', { d: 'M6.6 14h2.8' }]],
  chevronDown: [['path', { d: 'M4.5 6.5L8 10l3.5-3.5' }]],
  chevronRight: [['path', { d: 'M6.5 4.5L10 8l-3.5 3.5' }]],
  alert: [['circle', { cx: 8, cy: 8, r: 6 }], ['path', { d: 'M8 5v3.6' }], ['circle', { cx: 8, cy: 10.9, r: 0.6, ...FILL }]],
  close: [['path', { d: 'M4.5 4.5l7 7M11.5 4.5l-7 7' }]],
  more: [['circle', { cx: 4, cy: 8, r: 0.9, ...FILL }], ['circle', { cx: 8, cy: 8, r: 0.9, ...FILL }], ['circle', { cx: 12, cy: 8, r: 0.9, ...FILL }]],
  list: [['path', { d: 'M5.5 4.5h8M5.5 8h8M5.5 11.5h8' }], ['circle', { cx: 2.7, cy: 4.5, r: 0.7, ...FILL }], ['circle', { cx: 2.7, cy: 8, r: 0.7, ...FILL }], ['circle', { cx: 2.7, cy: 11.5, r: 0.7, ...FILL }]],
  chart: [['path', { d: 'M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5' }]],
  brand: [['circle', { cx: 8, cy: 8, r: 6 }], ['circle', { cx: 8, cy: 8, r: 3 }], ['path', { d: 'M8 8l4-4' }]],
  plus: [['path', { d: 'M8 3.5v9M3.5 8h9' }]],
  minus: [['path', { d: 'M3.5 8h9' }]],
  mixed: [['path', { d: 'M8 2.5v6M5 5.5h6M5 12.5h6' }]],
  pending: [['circle', { cx: 8, cy: 8, r: 2.5 }]],
  skip: [['path', { d: 'M3.5 4.5L7 8l-3.5 3.5M8.5 4.5L12 8l-3.5 3.5' }]],
} satisfies Record<string, Shape[]>;

export type IconName = keyof typeof PATHS;

export interface IconProps {
  name: IconName | (string & {});
  size?: number;
  className?: string;
}

export function Icon({ name, size = 16, className }: IconProps) {
  const shapes: Shape[] = (PATHS as Record<string, Shape[]>)[name] ?? [];
  return (
    <svg
      className={cx('tc-ico', className)}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {shapes.map(([Tag, attrs], i) => (
        <Tag key={i} {...attrs} />
      ))}
    </svg>
  );
}
