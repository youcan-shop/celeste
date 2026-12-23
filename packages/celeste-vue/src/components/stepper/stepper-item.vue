<script setup lang="ts">
import type { StepperItemProps as RekaStepperItemProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { reactiveOmit } from '@vueuse/core';
import clsx from 'clsx';
import { StepperIndicator, StepperItem, StepperTitle, StepperTrigger } from 'reka-ui';

export interface StepperItemProps extends Pick<RekaStepperItemProps, 'step' | 'disabled' | 'completed'> {
  title: string;
  class?: HTMLAttributes['class'];
}

const props = defineProps<StepperItemProps>();

const delegated = reactiveOmit(props, 'title', 'class');
</script>

<template>
  <StepperItem
    v-slot="{ state }"
    v-bind="delegated"
    :class="clsx('celeste-stepper-item', props.class)"
  >
    <StepperTrigger class="celeste-stepper-trigger">
      <StepperIndicator class="celeste-stepper-indicator">
        <i v-if="state === 'completed'" class="i-celeste-check-line" />
        <template v-else>
          {{ step }}
        </template>
      </StepperIndicator>
      <StepperTitle as="span" class="celeste-stepper-title">
        {{ title }}
      </StepperTitle>
    </StepperTrigger>
    <i class="celeste-stepper-separator i-celeste-arrow-right-s-line" />
  </StepperItem>
</template>

<style scoped lang="scss">
.celeste-stepper-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-16);

  &:last-child .celeste-stepper-separator,
  &[data-orientation='vertical'] .celeste-stepper-separator {
    display: none;
  }
}

.celeste-stepper-trigger {
  display: flex;
  align-items: center;
  padding: 0;
  transition-property: background-color, color, box-shadow;
  transition-duration: var(--animation-fast);
  transition-timing-function: ease-out;
  border: none;
  border-radius: var(--radius-10);
  outline: none;
  background: none;
  color: var(--color-text-sub-600);
  font: var(--paragraph-sm);
  text-align: start;
  cursor: pointer;
  gap: var(--spacing-8);

  &[data-state='active'],
  &[data-state='completed'],
  &:hover:not(:disabled) {
    color: var(--color-text-strong-950);
  }

  &:disabled {
    cursor: default;
  }

  &[data-orientation='vertical'] {
    width: 100%;
    padding: var(--spacing-8);
    background-color: var(--color-bg-weak-50);

    &[data-state='active'] {
      background-color: var(--color-bg-white-0);
      box-shadow: var(--shadow-regular-xs);
    }
  }

  &:focus-visible {
    box-shadow: var(--shadow-buttons-important-focus);
  }
}

.celeste-stepper-indicator {
  display: flex;
  box-sizing: border-box;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: 1px solid var(--color-stroke-soft-200);
  border-radius: var(--radius-full);
  background-color: var(--color-bg-white-0);
  color: var(--color-text-sub-600);
  font: var(--label-xs);

  i {
    width: 14px;
    height: 14px;
  }

  [data-state='active'] > & {
    border-color: transparent;
    background-color: var(--color-primary-base);
    color: var(--color-static-white);
  }

  [data-state='completed'] > & {
    border-color: transparent;
    background-color: var(--color-state-success-base);
    color: var(--color-static-white);
  }
}

.celeste-stepper-separator {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--color-icon-soft-400);

  &:dir(rtl) {
    transform: scaleX(-1);
  }
}
</style>
