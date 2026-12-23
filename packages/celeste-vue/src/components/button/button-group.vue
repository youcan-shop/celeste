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
$stroke-map: (
  'neutral': var(--color-bg-soft-200),
  'primary': var(--color-primary-base),
  'error': var(--color-state-error-base),
);

.celeste-button-group {
  display: inline-flex;

  :deep(> .celeste-button:not(:first-child)),
  :deep(> :not(:first-child) .celeste-button) {
    border-start-start-radius: 0;
    border-end-start-radius: 0;

    &.celeste-button-variant-stroke {
      margin-inline-start: -1px;
    }

    &:not(.celeste-button-variant-stroke) {
      border-inline-start-color: color-mix(in srgb, var(--celeste-button-fg, currentcolor) 25%, transparent) !important;
    }
  }

  :deep(> .celeste-button:not(:last-child)),
  :deep(> :not(:last-child) .celeste-button) {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  @each $intent, $color in $stroke-map {
    :deep(.celeste-button-intent-#{$intent}.celeste-button-variant-stroke) {
      border-color: $color !important;
    }
  }

  :deep(.celeste-button:focus-visible) {
    z-index: 1;
  }
}
</style>
