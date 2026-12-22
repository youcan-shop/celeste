<script setup lang="ts">
import type { ComboboxContentEmits, ComboboxContentProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { ComboboxContent, ComboboxPortal, ComboboxViewport, useForwardPropsEmits } from 'reka-ui';
import { computed } from 'vue';

const props = withDefaults(defineProps<ComboboxContentProps & { class?: HTMLAttributes['class'] }>(), {
  position: 'popper',
  align: 'start',
  sideOffset: 8,
});
const emits = defineEmits<ComboboxContentEmits>();

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;

  return delegated;
});

const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <ComboboxPortal>
    <ComboboxContent
      v-bind="forwarded"
      :class="clsx('celeste-dropdown-content', props.class)"
    >
      <ComboboxViewport class="celeste-dropdown-items-viewport">
        <slot />
      </ComboboxViewport>
    </ComboboxContent>
  </ComboboxPortal>
</template>

<style lang="scss" scoped>
.celeste-dropdown-content,
div:deep(.celeste-dropdown-content) {
  --dropdown-height: 300px;
  --dropdown-min-width: var(--reka-combobox-trigger-width, 300px);

  display: flex;
  z-index: 50;
  box-sizing: border-box;
  flex-direction: column;
  width: max-content;
  min-width: var(--dropdown-min-width);
  max-width: max(var(--reka-popper-anchor-width), 320px);
  max-height: var(--dropdown-height);
  padding: var(--spacing-4);
  overflow: visible;
  transform-origin: var(--reka-combobox-content-transform-origin);
  animation-duration: var(--animation-fast);
  animation-timing-function: ease-out;
  border: 1px solid var(--color-stroke-soft-200);
  border-radius: var(--radius-10);
  background-color: var(--color-bg-white-0);
  box-shadow: var(--shadow-regular-md);
  gap: var(--spacing-2);

  &[data-state='open'] {
    animation-name: slide-up-and-fade;
  }

  &[data-state='closed'] {
    animation-name: slide-down-and-fade;
  }
}

div:deep(.celeste-dropdown-items-viewport) {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);

  &:has(.celeste-dropdown-inner-input:not(.sr-only)) {
    scroll-padding-top: var(--spacing-40);
  }
}

@keyframes slide-up-and-fade {
  from {
    transform: translateY(10px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes slide-down-and-fade {
  from {
    transform: translateY(0);
    opacity: 1;
  }

  to {
    transform: translateY(10px);
    opacity: 0;
  }
}
</style>
