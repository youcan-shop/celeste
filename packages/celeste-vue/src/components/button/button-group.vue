<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';

export interface ButtonGroupProps {
  class?: HTMLAttributes['class'];
}

const props = defineProps<ButtonGroupProps>();
</script>

<template>
  <div role="group" :class="clsx('celeste-button-group', props.class)">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.celeste-button-group {
  display: inline-flex;
  gap: 1px;

  :deep(> .celeste-button:not(:first-child)),
  :deep(> :not(:first-child) .celeste-button) {
    border-start-start-radius: 0;
    border-end-start-radius: 0;

    &.celeste-button-variant-stroke {
      margin-inline-start: -2px;
    }
  }

  :deep(> .celeste-button:not(:last-child)),
  :deep(> :not(:last-child) .celeste-button) {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :deep(.celeste-button-intent-neutral.celeste-button-variant-stroke) {
    border-color: var(--color-bg-soft-200) !important;
  }

  :deep(.celeste-button:focus-visible) {
    z-index: 1;
  }
}
</style>
