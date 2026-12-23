<script setup lang="ts">
import type { StepperRootEmits, StepperRootProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { reactiveOmit } from '@vueuse/core';
import clsx from 'clsx';
import { StepperRoot, useForwardPropsEmits } from 'reka-ui';
import { useDirection } from '@/composables/use-direction';

export interface StepperProps extends Pick<StepperRootProps, 'modelValue' | 'defaultValue' | 'dir' | 'linear' | 'orientation'> {
  variant?: 'number' | 'dot';
  class?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<StepperProps>(), {
  linear: true,
  variant: 'number',
});
const emits = defineEmits<StepperRootEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, 'variant', 'class'), emits);

const dir = useDirection(() => props.dir);
</script>

<template>
  <StepperRoot
    v-bind="forwarded"
    :announce="false"
    :dir
    :class="clsx('celeste-stepper', `celeste-stepper-variant-${variant}`, props.class)"
  >
    <slot />
  </StepperRoot>
</template>

<style scoped lang="scss">
.celeste-stepper {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-16);

  &[data-orientation='vertical'] {
    flex-flow: column nowrap;
  }

  &-variant-number[data-orientation='vertical'] {
    gap: var(--spacing-8);
  }

  &-variant-dot {
    gap: var(--spacing-10);

    :deep(.celeste-stepper-trigger) {
      position: relative;
      width: 8px;
      height: 8px;
      padding: 0;
      border-radius: var(--radius-full);
      background-color: var(--color-bg-soft-200);
      box-shadow: none;

      &::before {
        content: '';
        position: absolute;
        inset: -5px;
      }

      &[data-state='active'] {
        background-color: var(--color-primary-base);
      }

      &:focus-visible {
        box-shadow: var(--shadow-buttons-important-focus);
      }
    }

    :deep(.celeste-stepper-indicator),
    :deep(.celeste-stepper-title),
    :deep(.celeste-stepper-separator) {
      display: none;
    }
  }
}
</style>
