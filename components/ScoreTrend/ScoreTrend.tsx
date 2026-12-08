import { useEffect, useRef, useState } from 'react';
import { cx } from '../utils';

export interface ScoreTrendProps {
  points: { label: string; value: number }[];
  min?: number;
  max?: number;
  height?: number;
  /** Formats the last-point label and the values in the `aria-label`. */
  format?: (value: number) => string;
  className?: string;
}

const PAD = { top: 20, right: 36, bottom: 22, left: 8 };

export function ScoreTrend({ points, min, max, height = 96, format = String, className }: ScoreTrendProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [width, setWidth] = useState(320);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(120, Math.round(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (points.length === 0) return null;

  const values = points.map((p) => p.value);
  let lo = min ?? Math.min(...values);
  let hi = max ?? Math.max(...values);
  if (hi === lo) {
    lo -= 1;
    hi += 1;
  }
  const innerW = width - PAD.left - PAD.right;
  const innerH = height - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (points.length === 1 ? innerW / 2 : (i / (points.length - 1)) * innerW);
  const y = (v: number) => PAD.top + innerH - ((v - lo) / (hi - lo)) * innerH;
  const coords = points.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`);
  const last = points[points.length - 1];
  const first = points[0];
  const summary = points.map((p) => `${p.label} ${format(p.value)}`).join(', ');

  return (
    <svg ref={ref} className={cx('tc', 'tc-trend', className)} width="100%" height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Score trend: ${summary}`}>
      <line className="tc-trend-base" x1={PAD.left} x2={width - PAD.right} y1={PAD.top + innerH} y2={PAD.top + innerH} />
      {points.length > 1 && <polyline className="tc-trend-line" points={coords.join(' ')} />}
      {points.map((p, i) => (
        <circle key={i} className={cx('tc-trend-dot', i === points.length - 1 && 'is-last')} cx={x(i)} cy={y(p.value)} r={i === points.length - 1 ? 4 : 2.5} />
      ))}
      <text className="tc-trend-value" x={x(points.length - 1)} y={y(last.value) - 9} textAnchor="middle">
        {format(last.value)}
      </text>
      <text className="tc-trend-label" x={x(0)} y={height - 6} textAnchor={points.length === 1 ? 'middle' : 'start'}>
        {first.label}
      </text>
      {points.length > 1 && (
        <text className="tc-trend-label" x={x(points.length - 1)} y={height - 6} textAnchor="end">
          {last.label}
        </text>
      )}
    </svg>
  );
}
