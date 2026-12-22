import type { Ref } from 'vue';
import { watch } from 'vue';

export function useReturnFocus(open: Ref<boolean>, trigger: () => HTMLElement | undefined): (event: Event) => void {
  let origin: HTMLElement | undefined;

  watch(open, (isOpen) => {
    if (!isOpen || typeof document === 'undefined')
      return;

    const active = document.activeElement as HTMLElement;
    origin = trigger()?.contains(active) ? active : undefined;
  }, { flush: 'sync', immediate: true });

  return (event) => {
    if (event.defaultPrevented)
      return;

    setTimeout(() => document.activeElement === document.body && origin?.focus());
  };
}
