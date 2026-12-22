import type { Direction } from 'reka-ui';
import type { ComputedRef, MaybeRefOrGetter } from 'vue';
import { computed, getCurrentInstance, onMounted, ref, toValue, watch } from 'vue';

const revision = ref(0);

let observer: MutationObserver | undefined;

function observeDocument(): void {
  if (observer || typeof document === 'undefined')
    return;

  observer = new MutationObserver(() => revision.value++);
  observer.observe(document.documentElement, { attributeFilter: ['dir'], subtree: true });
}

function documentDirection(): Direction {
  return typeof document !== 'undefined' && document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';
}

export function useDirection(override?: MaybeRefOrGetter<Direction | undefined>): ComputedRef<Direction> {
  const instance = getCurrentInstance();
  const resolved = ref<Direction>(documentDirection());

  observeDocument();

  function read(): void {
    const parent = (instance?.vnode.el as Node | null | undefined)?.parentElement;

    resolved.value = parent
      ? getComputedStyle(parent).direction === 'rtl' ? 'rtl' : 'ltr'
      : documentDirection();
  }

  onMounted(read);
  watch(revision, read);

  return computed(() => toValue(override) ?? resolved.value);
}
