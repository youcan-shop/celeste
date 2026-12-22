<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { AvatarProps } from './avatar.vue';
import clsx from 'clsx';
import { toRef } from 'vue';
import { provideAvatarGroupContext } from './context';

export interface AvatarGroupProps {
  size?: AvatarProps['size'];
  more?: number;
  compact?: boolean;
  class?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<AvatarGroupProps>(), {
  size: 40,
});

provideAvatarGroupContext({ size: toRef(props, 'size') });
</script>

<template>
  <div
    :class="clsx(
      'celeste-avatar-group',
      `celeste-avatar-group-${size}`,
      compact && 'celeste-avatar-group-compact',
      props.class,
    )"
  >
    <slot />
    <span
      v-if="more"
      class="celeste-avatar-group-more"
      dir="ltr"
    >+{{ more }}</span>
  </div>
</template>

<style scoped lang="scss">
@use 'sass:list';

$sizes: (
  20: (
    2px,
    var(--subheading-xxs),
  ),
  24: (
    2px,
    var(--label-xs),
  ),
  32: (
    4px,
    var(--label-sm),
  ),
  40: (
    6px,
    var(--label-md),
  ),
  48: (
    8px,
    var(--label-lg),
  ),
  56: (
    12px,
    var(--label-lg),
  ),
  64: (
    12px,
    var(--title-h5-title),
  ),
  72: (
    16px,
    var(--title-h5-title),
  ),
  80: (
    16px,
    var(--title-h5-title),
  ),
);

.celeste-avatar-group {
  display: flex;
  align-items: center;
  width: max-content;

  :deep(.celeste-avatar),
  &-more {
    box-shadow: 0 0 0 2px var(--color-stroke-white-0);
  }

  &-more {
    display: inline-flex;
    position: relative;
    box-sizing: border-box;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    padding-inline: var(--spacing-2);
    border-radius: var(--radius-full);
    background-color: var(--color-bg-soft-200);
    color: var(--color-text-sub-600);
  }

  @each $size, $values in $sizes {
    &-#{$size} {
      :deep(> :not(:first-child)) {
        margin-inline-start: -#{list.nth($values, 1)};
      }

      .celeste-avatar-group-more {
        min-width: #{$size}px;
        height: #{$size}px;
        font: list.nth($values, 2);
      }
    }
  }

  &-compact {
    padding: 2px;
    border-radius: var(--radius-full);
    background-color: var(--color-bg-white-0);
    box-shadow:
      var(--shadow-regular-xs),
      0 0 0 1px var(--color-stroke-soft-200);

    :deep(> :not(:first-child)) {
      margin-inline-start: -2px;
    }

    .celeste-avatar-group-more {
      min-width: auto;
      padding-inline: var(--spacing-8);
      background-color: transparent;
      box-shadow: none;
    }
  }
}
</style>
