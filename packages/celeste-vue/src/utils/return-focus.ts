export function returnFocus(event: Event, trigger?: HTMLElement): void {
  if (!event.defaultPrevented && (event.target as HTMLElement).contains(document.activeElement))
    trigger?.querySelector<HTMLElement>('button, a[href], input, [tabindex]')?.focus();
}
