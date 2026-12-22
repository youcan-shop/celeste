<script setup lang="ts">
import type { PaginationRootEmits, PaginationRootProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { reactiveOmit } from '@vueuse/core';
import { clsx } from 'clsx';
import { PaginationRoot, useForwardPropsEmits } from 'reka-ui';

export interface PaginationProps extends PaginationRootProps {
  class?: HTMLAttributes['class'];
  variant?: 'basic' | 'rounded' | 'group';
}

const props = withDefaults(defineProps<PaginationProps>(), { variant: 'basic' });
const emits = defineEmits<PaginationRootEmits>();

const delegated = reactiveOmit(props, 'class');
const forwarded = useForwardPropsEmits(delegated, emits);
</script>

<template>
  <PaginationRoot
    v-slot="sprops"
    v-bind="forwarded"
    data-slot="pagination"
    :class="clsx('celeste-pagination', `celeste-pagination-variant-${props.variant}`, props.class)"
  >
    <div v-if="$slots.leading" class="celeste-pagination-leading">
      <slot name="leading" v-bind="sprops" />
    </div>
    <div class="celeste-pagination-center">
      <slot v-bind="sprops" />
    </div>
    <div v-if="$slots.trailing" class="celeste-pagination-trailing">
      <slot name="trailing" v-bind="sprops" />
    </div>
  </PaginationRoot>
</template>

<style scoped>
:deep(*) {
  box-sizing: border-box;
}

.celeste-pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: var(--spacing-8);
}

.celeste-pagination-leading,
.celeste-pagination-trailing {
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
}

.celeste-pagination-center {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-8);
}

.celeste-pagination :deep(.celeste-pagination-element) {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  transition: all var(--animation-fast) ease;
  border: 1px solid var(--color-stroke-soft-200);
  background-color: var(--color-bg-white-0);
  color: var(--color-text-sub-600);
  font: var(--label-sm);
  cursor: pointer;
}

.celeste-pagination :deep(.celeste-pagination-element:not(.celeste-pagination-item, .celeste-pagination-ellipsis)) {
  border-color: transparent;
}

.celeste-pagination
  :deep(.celeste-pagination-element:hover:not(:disabled, [disabled='true'], .celeste-pagination-item-active)) {
  border-color: transparent;
  background-color: var(--color-bg-weak-50);
}

.celeste-pagination :deep(.celeste-pagination-element:focus-visible:not(:disabled, [disabled='true'])) {
  outline: none;
  box-shadow: var(--shadow-buttons-important-focus);
  color: var(--color-text-strong-950);
}

.celeste-pagination :deep(.celeste-pagination-element:is(:disabled, [disabled='true'])) {
  color: var(--color-text-disabled-300);
  cursor: not-allowed;
}

.celeste-pagination :deep(.celeste-pagination-item-active) {
  border-color: transparent;
  background-color: var(--color-bg-weak-50);
  color: var(--color-text-strong-950);
  cursor: default;
}

.celeste-pagination :deep(.celeste-pagination-element i) {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
}

.celeste-pagination :deep(.celeste-pagination-element:dir(rtl) i) {
  transform: scaleX(-1);
}

.celeste-pagination-variant-basic :deep(.celeste-pagination-element) {
  border-radius: var(--radius-8);
}

.celeste-pagination-variant-rounded :deep(.celeste-pagination-element) {
  border-radius: var(--radius-full);
}

.celeste-pagination-variant-group :deep(.celeste-pagination-content) {
  overflow: hidden;
  border: 1px solid var(--color-stroke-soft-200);
  border-radius: var(--radius-8);
  gap: var(--spacing-0);
}

.celeste-pagination-variant-group :deep(.celeste-pagination-element) {
  width: 40px;
  border: none;
  border-inline-start: 1px solid var(--color-stroke-soft-200);
  border-radius: 0;
}

.celeste-pagination-variant-group :deep(.celeste-pagination-element:focus-visible:not(:disabled, [disabled='true'])) {
  box-shadow: inset 0 0 0 1px var(--color-stroke-strong-950);
}

.celeste-pagination-variant-group
  :deep(.celeste-pagination-element:not(.celeste-pagination-item, .celeste-pagination-ellipsis)) {
  border-inline-start-color: var(--color-stroke-soft-200);
}

.celeste-pagination-variant-group :deep(.celeste-pagination-element:first-child) {
  border-inline-start: none;
}

.celeste-pagination-variant-group
  :deep(.celeste-pagination-element:hover:not(:disabled, [disabled='true'], .celeste-pagination-item-active)) {
  border-inline-start-color: var(--color-stroke-soft-200);
}

.celeste-pagination-variant-group :deep(.celeste-pagination-item-active),
.celeste-pagination-variant-group
  :deep(.celeste-pagination-element:hover:not(:disabled, [disabled='true'], .celeste-pagination-item-active) + *) {
  border-inline-start-color: var(--color-stroke-soft-200);
}
</style>
