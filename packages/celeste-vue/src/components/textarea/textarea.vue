<script setup lang="ts">
import type { StyleValue, TextareaHTMLAttributes } from 'vue';
import clsx from 'clsx';

export interface TextAreaProps {
  class?: TextareaHTMLAttributes['class'];
  style?: StyleValue;
  placeholder?: string;
  showCount?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  maxLength?: TextareaHTMLAttributes['maxlength'];
}

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<TextAreaProps>(), {
  disabled: false,
  hasError: false,
  placeholder: 'Placeholder',
  showCount: true,
});

const modelValue = defineModel<string>();
</script>

<template>
  <div
    :class="clsx(
      'celeste-textarea-wrapper',
      props.class,
    )"
    :style="style"
    :has-error="hasError"
    :aria-disabled="disabled"
    @click="$el.querySelector('textarea')?.focus()"
  >
    <div class="celeste-textarea-body">
      <textarea
        v-model="modelValue"
        v-bind="$attrs"
        :placeholder="placeholder"
        :maxlength="maxLength"
        :disabled="disabled"
        class="celeste-textarea"
      />
      <span v-if="showCount && Number(maxLength)" class="celeste-textarea-count">
        {{ `${modelValue?.length || 0}/${maxLength}` }}
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@mixin transition-default {
  transition-property: background-color, border-color, box-shadow, text-decoration-color, color;
  transition-duration: var(--animation-fast);
  transition-timing-function: ease-out;
}

.celeste-textarea-wrapper {
  @include transition-default;

  padding: var(--spacing-10);
  border: 1px solid var(--color-stroke-soft-200);
  border-radius: var(--radius-12);
  background: var(--color-bg-white-0);
  box-shadow: var(--shadow-regular-xs);
  color: var(--color-text-strong-950);
  font: var(--paragraph-sm);
  cursor: text;

  &:hover:not(:focus-within) {
    border-color: var(--color-bg-weak-50);
    background: var(--color-bg-weak-50);
    box-shadow: none;
  }

  &:focus-within {
    &:not([aria-disabled='true']) {
      border: 1px solid var(--color-stroke-strong-950);
      outline: none;
      box-shadow: var(--shadow-buttons-important-focus);
    }
  }

  .celeste-textarea-body {
    display: flex;
    flex-direction: column;
    min-height: 90px;
    overflow: hidden;
    gap: var(--spacing-8);
    resize: vertical;
  }

  .celeste-textarea-count {
    align-self: flex-end;
    margin-inline-end: var(--spacing-16);
    color: var(--color-text-soft-400);
    font: var(--subheading-xxs);
  }

  &[aria-disabled='true'] {
    border-color: transparent;
    background: var(--color-bg-weak-50);
    box-shadow: none;
    cursor: not-allowed;

    .celeste-textarea-body {
      resize: none;
    }

    .celeste-textarea-count {
      color: var(--color-icon-disabled-300);
    }
  }

  &[has-error='true']:not([aria-disabled='true']) {
    &,
    &:hover,
    &:focus-within {
      border-color: var(--color-state-error-base);
    }

    &:focus-within {
      box-shadow: var(--shadow-buttons-error-focus);
    }

    .celeste-textarea-count {
      color: var(--color-state-error-base);
    }
  }

  .celeste-textarea {
    @include transition-default;

    flex: 1;
    width: 100%;
    min-height: 0;
    border: none;
    background: transparent;
    box-shadow: none;
    color: inherit;
    font: inherit;
    resize: none;

    &::placeholder {
      @include transition-default;

      color: var(--color-text-soft-400);
    }

    &:hover {
      &::placeholder {
        color: var(--color-text-sub-600);
      }
    }

    &:focus-visible,
    &:focus {
      outline: none;
    }

    &:disabled {
      color: var(--color-text-disabled-300);
      pointer-events: none;

      &::placeholder {
        color: var(--color-text-disabled-300);
      }
    }
  }
}
</style>
