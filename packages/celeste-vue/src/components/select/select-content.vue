<script setup lang="ts">
import type { SelectContentEmits, SelectContentProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { SelectContent, SelectPortal, SelectViewport, useForwardPropsEmits } from 'reka-ui';
import { useDelegatedProps } from '@/composables/use-delegated-props';

const props = withDefaults(defineProps<SelectContentProps & {
  class?: HTMLAttributes['class'];
  width?: 'full' | 'fit';
}>(), { width: 'full', sideOffset: 8 });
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
  animation: open var(--animation-fast) forwards;
  border: 1px solid var(--color-stroke-soft-200);
  border-radius: var(--radius-10);
  background-color: var(--color-bg-white-0);
  box-shadow: var(--shadow-regular-md);
  scale: 0.98;

  &[width='full'] {
    width: max-content;
    min-width: var(--reka-select-trigger-width);
    max-width: max(var(--reka-select-trigger-width), 320px);
  }

  .celeste-select-view-port {
    padding: var(--spacing-4);
  }

  .celeste-select-view-port,
  .celeste-select-view-port > [role='group'] {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-2);
  }
}

@keyframes open {
  to {
    scale: 1;
  }
}
</style>
