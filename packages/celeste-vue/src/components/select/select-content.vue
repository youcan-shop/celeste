<script setup lang="ts">
import type { SelectContentEmits, SelectContentProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { SelectContent, SelectPortal, SelectViewport, useForwardPropsEmits } from 'reka-ui';
import { useDelegatedProps } from '@/composables/use-delegated-props';

const props = withDefaults(defineProps<SelectContentProps & {
  class?: HTMLAttributes['class'];
  width?: 'full' | 'fit';
}>(), { width: 'full' });
const emits = defineEmits<SelectContentEmits>();

const delegatedProps = useDelegatedProps(props, 'class');
const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <SelectPortal>
    <SelectContent
      v-bind="forwarded"
      position="popper"
      :data-width="width"
      :class="clsx('celeste-select-content', props.class)"
    >
      <SelectViewport class="celeste-select-view-port">
        <slot />
      </SelectViewport>
    </SelectContent>
  </SelectPortal>
</template>

<style scoped lang="scss">
:deep(.celeste-select-content) {
  z-index: 50;
  max-height: var(--reka-select-content-available-height);
  overflow-y: scroll;
  animation: var(--animation-fast) forwards;
  border: 1px solid var(--color-stroke-soft-200);
  border-radius: var(--radius-12);
  background-color: var(--color-bg-white-0);
  box-shadow: var(--shadow-regular-md);
  scale: 0.98;

  &[data-side='top'] {
    margin-block-start: var(--spacing-4);
    animation-name: open-top;
  }

  &[data-side='bottom'] {
    margin-block-end: var(--spacing-4);
    animation-name: open-bottom;
  }

  &[width='full'] {
    width: var(--reka-select-trigger-width);
  }

  .celeste-select-view-port {
    padding: var(--spacing-6);
  }

  .celeste-select-view-port,
  .celeste-select-view-port > [role='group'] {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-2);
  }
}

@keyframes open-bottom {
  to {
    scale: 1;
    margin-block-start: var(--spacing-8);
  }
}

@keyframes open-top {
  to {
    scale: 1;
    margin-block-end: var(--spacing-8);
  }
}
</style>
