<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { AccordionContent, AccordionHeader, AccordionItem, AccordionTrigger } from 'reka-ui';

export interface AccordionItemProps {
  value: string;
  title?: string;
  icon?: string;
  disabled?: boolean;
  class?: HTMLAttributes['class'];
}

const props = defineProps<AccordionItemProps>();
</script>

<template>
  <AccordionItem
    v-slot="{ open }"
    :value="value"
    :disabled="disabled"
    :class="clsx('celeste-accordion-item', props.class)"
  >
    <AccordionHeader class="celeste-accordion-header">
      <AccordionTrigger class="celeste-accordion-trigger">
        <i v-if="icon" :class="clsx('celeste-accordion-icon', icon)" />
        <span class="celeste-accordion-title">
          <slot name="title">{{ title }}</slot>
        </span>
        <i :class="clsx('celeste-accordion-toggle', open ? 'i-celeste-subtract-line' : 'i-celeste-add-line')" />
      </AccordionTrigger>
    </AccordionHeader>
    <AccordionContent class="celeste-accordion-content">
      <div class="celeste-accordion-body">
        <slot />
      </div>
    </AccordionContent>
  </AccordionItem>
</template>

<style scoped lang="scss">
.celeste-accordion-item {
  padding-bottom: var(--spacing-14);
  transition:
    background-color var(--animation-fast) ease-out,
    border-color var(--animation-fast) ease-out;
  border: 1px solid var(--color-stroke-soft-200);
  border-radius: var(--radius-10);
  background-color: var(--color-bg-white-0);

  &[data-state='open'],
  &:hover:not([data-disabled]) {
    border-color: transparent;
    background-color: var(--color-bg-weak-50);
  }

  &:has(> .celeste-accordion-header > :focus-visible) {
    border-color: var(--color-stroke-strong-950);
  }
}

.celeste-accordion-header {
  margin: 0;
}

.celeste-accordion-trigger {
  display: flex;
  box-sizing: border-box;
  align-items: center;
  width: 100%;
  margin-bottom: calc(-1 * var(--spacing-14));
  padding: var(--spacing-14);
  border: 0;
  outline: none;
  background: none;
  color: var(--color-text-strong-950);
  font: var(--label-sm);
  text-align: start;
  cursor: pointer;
  gap: var(--spacing-10);

  &[data-disabled] {
    color: var(--color-text-disabled-300);
    cursor: not-allowed;

    i {
      color: inherit;
    }
  }
}

.celeste-accordion-title {
  flex: 1;
  min-width: 0;
}

.celeste-accordion-icon,
.celeste-accordion-toggle {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--color-icon-sub-600);
}

.celeste-accordion-content {
  overflow: hidden;

  &[data-state='open'] {
    animation: celeste-collapsible-down var(--animation-fast) ease-out;
  }

  &[data-state='closed'] {
    animation: celeste-collapsible-up var(--animation-fast) ease-out;
  }
}

.celeste-accordion-body {
  padding: var(--spacing-6) var(--spacing-14) 0;
  color: var(--color-text-sub-600);
  font: var(--paragraph-sm);
}

@media (prefers-reduced-motion: reduce) {
  .celeste-accordion-content[data-state] {
    animation: none;
  }
}
</style>
