<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { uid } from '@/utils/crypto';

export interface AlertProps {
  class?: HTMLAttributes['class'];
  size?: 'xs' | 'sm' | 'lg';
  variant?: 'fill' | 'light' | 'lighter' | 'stroke';
  state?: 'information' | 'success' | 'warning' | 'error' | 'feature';
  dismissable?: boolean;
  banner?: boolean;
}

const props = withDefaults(
  defineProps<AlertProps>(),
  { size: 'xs', variant: 'fill', state: 'information', dismissable: false },
);

defineEmits(['dismiss']);

const labelledby = uid();
const describedby = uid();

const ICON_MAP: Record<NonNullable<AlertProps['state']>, string> = {
  warning: 'i-celeste-alert-fill',
  feature: 'i-celeste-magic-fill',
  error: 'i-celeste-error-warning-fill',
  success: 'i-celeste-checkbox-circle-fill',
  information: 'i-celeste-information-fill',
};
</script>

<template>
  <div
    :aria-labelledby="labelledby"
    :aria-describedby="describedby"
    role="alert"
    class="celeste-alert"
    :class="clsx(
      `celeste-alert--${banner ? 'banner' : size}`,
      `celeste-alert--${variant}--${state}`,
      props.class,
    )"
  >
    <i
      class="celeste-alert-icon"
      :class="[`celeste-alert-icon--${variant}--${state}`, ICON_MAP[props.state]]"
    />

    <div class="celeste-alert-inner" role="presentation">
      <div role="presentation" class="celeste-alert-content">
        <slot>
          <h5 :id="labelledby" class="celeste-alert-title">
            <slot name="title" />
          </h5>
          <div
            v-if="(banner || size === 'lg') && $slots.description"
            :id="describedby"
            class="celeste-alert-description"
          >
            <slot name="description" />
          </div>
        </slot>
      </div>

      <div
        v-if="$slots.primary || $slots.secondary"
        class="celeste-alert-actions"
        role="presentation"
      >
        <div v-if="$slots.primary" class="celeste-alert-action-primary">
          <slot name="primary" />
        </div>

        <div v-if="$slots.primary && $slots.secondary && size === 'lg'" class="celeste-alert-action-divider">
          ∙
        </div>

        <div v-if="$slots.secondary && size === 'lg'" class="celeste-alert-action-secondary">
          <slot name="secondary" />
        </div>
      </div>
    </div>

    <a
      v-if="dismissable"
      href="#"
      aria-label="close"
      class="celeste-alert-close"
      :class="[`celeste-alert-close--${variant}`]"
      @click.prevent="$emit('dismiss')"
    >
      <i class="i-celeste-close-line" />
    </a>
  </div>
</template>

<style lang="scss" scoped>
@use 'sass:map';

$alert-sizes: (
  'xs': (
    padding: 7px var(--spacing-8),
    gap: var(--spacing-8),
    border-radius: var(--radius-8),
    font: var(--label-xs),
  ),
  'sm': (
    padding: 7px var(--spacing-10),
    gap: var(--spacing-8),
    border-radius: var(--radius-8),
    font: var(--label-sm),
  ),
  'lg': (
    padding: 14px,
    gap: var(--spacing-12),
    border-radius: var(--radius-12),
    font: var(--label-sm),
  ),
);
$alert-style-map: (
  'fill': 'base',
  'light': 'light',
  'lighter': 'lighter',
);
$alert-styles: ('fill', 'light', 'lighter', 'stroke');
$alert-states: ('error' 'feature' 'warning' 'success' 'information');

@mixin alert-size($size) {
  $size-props: map.get($alert-sizes, $size);

  padding: map.get($size-props, padding);
  gap: map.get($size-props, gap);
  border-radius: map.get($size-props, border-radius);
}

@mixin alert-style($style, $state) {
  @if $style == 'stroke' {
    border: 1px solid var(--color-stroke-soft-200);
    background-color: var(--color-bg-white-0);
    box-shadow: var(--shadow-regular-md);
    color: var(--color-text-strong-950);

    & .celeste-alert-description {
      color: var(--color-text-sub-600);
    }

    & .celeste-alert-action-primary,
    & .celeste-alert-action-secondary,
    & .celeste-alert-action-divider {
      color: var(--color-text-strong-950);
    }
  } @else {
    border: 1px solid transparent;
    background-color: var(
      --color-state-#{if($state == 'feature', 'faded', $state)}-#{map.get($alert-style-map, $style)}
    );
    color: if($style == 'fill', var(--color-static-white), var(--color-text-strong-950));

    & .celeste-alert-description {
      opacity: if($style == 'fill', 1, 0.72);
      color: if($style == 'fill', var(--color-static-white), var(--color-text-strong-950));
    }

    & .celeste-alert-action-primary,
    & .celeste-alert-action-secondary,
    & .celeste-alert-action-divider {
      color: if($style == 'fill', var(--color-static-white), var(--color-text-strong-950));
    }
  }
}

@mixin icon-style($style, $state) {
  @if $style == 'fill' {
    color: var(--color-static-white);
  } @else {
    color: var(--color-state-#{if($state == 'feature', 'faded', $state)}-base);
  }
}

@mixin close-style($style) {
  @if $style == 'fill' {
    opacity: 0.72;
    color: var(--color-static-white);
  } @else {
    opacity: 0.4;
    color: var(--color-icon-strong-950);
  }
}

.celeste-alert {
  display: flex;
  box-sizing: border-box;
  align-items: flex-start;
  width: 100%;

  &-inner {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: space-between;
    min-width: 0;
    min-height: var(--icon-size);
    gap: var(--spacing-8);
  }

  &-content {
    flex: 1;
    min-width: 0;
    overflow-wrap: break-word;
  }

  &-icon {
    flex-shrink: 0;
    width: var(--icon-size);
    height: var(--icon-size);

    @each $style in $alert-styles {
      @each $state in $alert-states {
        &--#{$style}--#{$state} {
          @include icon-style($style, $state);
        }
      }
    }
  }

  &-close {
    display: flex;
    flex-shrink: 0;
    margin-inline-start: auto;

    i {
      width: var(--icon-size);
      height: var(--icon-size);
    }

    @each $style in $alert-styles {
      &--#{$style} {
        @include close-style($style);
      }
    }
  }

  &-title {
    margin: 0;
    font: var(--title-font);
  }

  &-description {
    font: var(--paragraph-sm);
  }

  &-actions {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: var(--spacing-8);
  }

  &-action-primary,
  &-action-secondary {
    display: flex;
  }

  &-action-divider {
    opacity: 0.48;
    font: var(--paragraph-sm);
    text-align: center;
  }

  &--xs {
    @include alert-size('xs');

    --icon-size: 16px;
    --action-font: var(--label-xs);
    --title-font: var(--paragraph-xs);

    & .celeste-alert-actions {
      margin-block: -2px;
    }
  }

  &--sm {
    @include alert-size('sm');

    --icon-size: 20px;
    --title-font: var(--paragraph-sm);
    --action-font: var(--label-sm);
  }

  &--lg {
    @include alert-size('lg');

    --icon-size: 20px;
    --action-font: var(--label-sm);
    --title-font: var(--label-sm);

    & .celeste-alert-inner {
      flex-direction: column;
      align-items: stretch;
      gap: var(--spacing-10);
    }
  }

  @each $style in ('fill', 'light', 'lighter', 'stroke') {
    @each $state in $alert-states {
      &--#{$style}--#{$state} {
        @include alert-style($style, $state);
      }
    }
  }

  &--banner,
  &[class*='celeste-alert--fill'] {
    .celeste-alert-actions :deep(.celeste-link-button:not(.celeste-link-button-disabled)) {
      color: inherit;
    }
  }

  &--banner {
    --icon-size: 20px;
    --title-font: var(--label-sm);

    display: grid;
    grid-template-columns: 1fr auto auto 1fr;
    padding: var(--spacing-12) var(--spacing-12) 11px;
    border-width: 0 0 1px;
    box-shadow: none;

    .celeste-alert-icon {
      grid-column: 2;
      margin-inline-end: var(--spacing-12);
    }

    .celeste-alert-inner {
      display: block;
      font: var(--paragraph-sm);
      line-height: 20px;
    }

    .celeste-alert-content,
    .celeste-alert-title,
    .celeste-alert-description {
      display: inline;
      line-height: inherit;
    }

    .celeste-alert-description::before {
      content: ' ∙ ';
    }

    .celeste-alert-actions {
      display: inline-flex;
      margin-inline-start: var(--spacing-8);
      vertical-align: bottom;
    }

    .celeste-alert-close {
      justify-self: end;
      margin-inline-start: var(--spacing-12);
    }
  }
}
</style>
