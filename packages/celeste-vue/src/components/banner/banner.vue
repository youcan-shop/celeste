<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { STATE_ICONS } from '@/utils/state-icons';

export interface BannerProps {
  variant?: 'fill' | 'light' | 'lighter' | 'stroke';
  state?: 'information' | 'success' | 'warning' | 'error' | 'feature';
  dismissable?: boolean;
  class?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<BannerProps>(), {
  variant: 'fill',
  state: 'information',
});

defineEmits(['dismiss']);
</script>

<template>
  <div
    role="status"
    :class="clsx('celeste-banner', `celeste-banner-${variant}`, `celeste-banner-${state}`, props.class)"
  >
    <div class="celeste-banner-content">
      <i :class="clsx('celeste-banner-icon', STATE_ICONS[state])" />
      <div>
        <span class="celeste-banner-title"><slot name="title" /></span>
        <template v-if="$slots.description">
          ∙ <slot name="description" />
        </template>
        <span v-if="$slots.primary" class="celeste-banner-action"><slot name="primary" /></span>
      </div>
    </div>
    <button
      v-if="dismissable"
      type="button"
      aria-label="close"
      class="celeste-banner-close"
      @click="$emit('dismiss')"
    >
      <i class="i-celeste-close-line" />
    </button>
  </div>
</template>

<style scoped lang="scss">
.celeste-banner {
  display: grid;
  box-sizing: border-box;
  grid-template-columns: 1fr auto 1fr;
  align-items: start;
  width: 100%;
  padding: var(--spacing-12);
  color: var(--color-text-strong-950);
  font: var(--paragraph-sm);
  line-height: 20px;

  i {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
  }

  &-content {
    display: flex;
    grid-column: 2;
    gap: var(--spacing-12);
  }

  &-title {
    font: var(--label-sm);
    line-height: inherit;
  }

  &-action {
    display: inline-flex;
    margin-inline-start: var(--spacing-8);
    vertical-align: bottom;
  }

  & &-action :deep(.celeste-link-button:not(.celeste-link-button-disabled)) {
    color: inherit;
  }

  &-close {
    display: flex;
    justify-self: end;
    margin-inline-start: var(--spacing-12);
    padding: 0;
    border: 0;
    border-radius: var(--radius-4);
    opacity: 0.48;
    background: none;
    color: inherit;
    cursor: pointer;

    &:hover,
    &:focus-visible {
      opacity: 1;
    }

    &:focus-visible {
      outline: 1px solid currentcolor;
    }
  }

  @each $state, $color in (information: information, success: success, warning: warning, error: error, feature: faded) {
    &-#{$state} {
      --celeste-banner-base: var(--color-state-#{$color}-base);
      --celeste-banner-light: var(--color-state-#{$color}-light);
      --celeste-banner-lighter: var(--color-state-#{$color}-lighter);
    }
  }

  &-icon {
    color: var(--celeste-banner-base);
  }

  &-fill {
    background-color: var(--celeste-banner-base);
    color: var(--color-static-white);

    .celeste-banner-icon {
      color: inherit;
    }

    .celeste-banner-close:not(:hover, :focus-visible) {
      opacity: 0.72;
    }
  }

  &-light {
    background-color: var(--celeste-banner-light);
  }

  &-lighter {
    background-color: var(--celeste-banner-lighter);
  }

  &-stroke {
    background-color: var(--color-bg-white-0);
    box-shadow: inset 0 -1px 0 var(--color-stroke-soft-200);
  }
}
</style>
