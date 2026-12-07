import type { MouseEvent } from 'react';

type NavigateHandler = (href: string, event: MouseEvent<HTMLAnchorElement>) => void;

/** Builds a click handler that calls `onNavigate` for an unmodified primary-button click only. */
export function navigateOnClick(href: string, onNavigate?: NavigateHandler) {
  if (!onNavigate) return undefined;
  return (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    onNavigate(href, event);
  };
}

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
