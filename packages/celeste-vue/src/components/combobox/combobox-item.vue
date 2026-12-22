<script setup lang="ts">
import type { ComboboxItemEmits } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { ComboboxItem, ComboboxItemIndicator, useForwardPropsEmits } from 'reka-ui';
import { computed } from 'vue';
import Checkbox from '../checkbox/checkbox.vue';

export interface ComboboxItemPropsType {
  class?: HTMLAttributes['class'];
  label: string;
  size?: 'sm' | 'lg';
  checkbox?: boolean;
  sublabel?: string;
  description?: string;
  selected?: boolean | 'indeterminate';
  focused?: boolean;
  value: string | number | boolean | Record<string, any>;
  icon?: string;
  image?: string;
  disabled?: boolean;
}

const props = withDefaults(defineProps<ComboboxItemPropsType>(), {
  size: 'sm',
});
const emits = defineEmits<ComboboxItemEmits>();

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;

  return delegated;
});

const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <ComboboxItem
    v-bind="(forwarded as any)"
    :disabled="disabled"
    as-child
  >
    <div
      tabindex="0"
      :aria-disabled="disabled"
      :class="clsx(
        props.class,
        'celeste-dropdown-item',
        { 'celeste-dropdown-item-disabled': disabled },
        { 'celeste-dropdown-item-focused': focused },
      )"
    >
      <Checkbox
        v-if="checkbox && size === 'sm'"
        :model-value="selected"
        :disabled="disabled"
      />
      <div
        v-if="$slots.prefix"
        :class="clsx(
          'celeste-dropdown-item-prefix',
          `celeste-dropdown-item-prefix-${size}`,
        )"
      >
        <slot name="prefix" />
      </div>
      <div class="celeste-dropdown-item-info">
        <div
          :class="clsx(
            'celeste-dropdown-item-header',
            `celeste-dropdown-item-header-${size}`,
          )"
        >
          <span class="celeste-dropdown-item-label" v-html="label" />
          <span v-if="sublabel" class="celeste-dropdown-item-sublabel">{{ sublabel }}</span>
        </div>
        <p v-if="description && size === 'lg'" class="celeste-dropdown-item-description">
          {{ description }}
        </p>
      </div>
      <div v-if="$slots.suffix" class="celeste-dropdown-item-suffix">
        <slot name="suffix" />
      </div>
      <ComboboxItemIndicator as-child>
        <i class="celeste-dropdown-item-indicator i-celeste-check-line" />
      </ComboboxItemIndicator>
    </div>
  </ComboboxItem>
</template>

<style lang="scss" scoped>
.celeste-dropdown-item {
  display: flex;
  position: relative;
  box-sizing: border-box;
  flex-shrink: 0;
  align-items: center;
  min-height: 32px;
  padding: var(--spacing-6);
  padding-inline-end: var(--spacing-28);
  transition-property: background-color;
  transition-duration: var(--animation-fast);
  transition-timing-function: ease-out;
  border-radius: var(--radius-6);
  background: var(--color-bg-white-0);
  cursor: pointer;
  gap: var(--spacing-8);

  i {
    color: var(--color-icon-sub-600);
  }

  &[data-highlighted],
  &:hover,
  &-focused,
  &:focus,
  &:focus-visible {
    outline: none;
    background: var(--color-bg-weak-50);
  }

  :deep(.celeste-input-wrapper) {
    gap: 0;
  }

  &-header {
    display: flex;
    align-items: center;
    gap: var(--spacing-4);
  }

  &-label,
  &-sublabel {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &-label {
    color: var(--color-text-strong-950);
    font: var(--paragraph-sm);
  }

  &-sublabel {
    color: var(--color-text-soft-400);
    font: var(--paragraph-xs);
  }

  &-description {
    margin: var(--spacing-0);
    color: var(--color-text-sub-600);
    font: var(--paragraph-xs);
  }

  .celeste-dropdown-item-prefix {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-icon-sub-600);

    &-lg {
      padding: var(--spacing-10);
      border: 1px solid var(--color-stroke-soft-200);
      border-radius: var(--radius-full);
      box-shadow: var(--shadow-regular-xs);
      gap: var(--spacing-10);
    }
  }

  .celeste-dropdown-item-suffix {
    color: var(--color-icon-sub-600);
  }

  &-indicator {
    position: absolute;
    top: 50%;
    width: 16px;
    height: 16px;
    transform: translateY(-50%);
    inset-inline-end: var(--spacing-6);
  }

  &-disabled {
    color: var(--color-text-disabled-300);
    cursor: not-allowed;

    :deep(i) {
      color: var(--color-text-disabled-300);
    }

    .celeste-dropdown-item-label,
    .celeste-dropdown-item-sublabel,
    .celeste-dropdown-item-description {
      color: var(--color-text-disabled-300);
    }
  }

  .celeste-dropdown-item-info {
    display: flex;
    flex: 1 0 0;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    gap: var(--spacing-4);
  }

  .celeste-dropdown-item-header-lg {
    .celeste-dropdown-item-label {
      font-weight: var(--font-weights-display-0);
    }
  }
}
</style>
