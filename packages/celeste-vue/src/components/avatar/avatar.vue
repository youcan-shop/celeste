<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { AvatarSize } from './context';
import clsx from 'clsx';
import { AvatarFallback, AvatarImage, AvatarRoot } from 'reka-ui';
import { computed } from 'vue';
import { injectAvatarGroupContext } from './context';

export interface AvatarProps {
  src?: string;
  name?: string;
  size?: AvatarSize;
  color?: 'gray' | 'yellow' | 'blue' | 'sky' | 'purple' | 'red';
  status?: 'online' | 'offline' | 'busy' | 'away';
  class?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<AvatarProps>(), {
  color: 'gray',
});

const ZERO_WIDTH_NON_JOINER = '\u200C';

const group = injectAvatarGroupContext(null);

const initials = computed(() => (props.name ?? '')
  .trim()
  .split(/\s+/)
  .slice(0, 2)
  .map(word => [...word][0])
  .join(ZERO_WIDTH_NON_JOINER));
</script>

<template>
  <AvatarRoot
    :key="src"
    :class="clsx(
      'celeste-avatar',
      `celeste-avatar-${size ?? group?.size.value ?? 40}`,
      `celeste-avatar-${color}`,
      props.class,
    )"
    :role="name ? 'img' : undefined"
    :aria-label="name"
  >
    <AvatarImage
      v-if="src"
      class="celeste-avatar-image"
      :src="src"
      alt=""
    />
    <AvatarFallback as-child>
      <slot>
        <span v-if="initials">{{ initials }}</span>
        <i v-else class="i-celeste-user-fill" />
      </slot>
    </AvatarFallback>
    <span v-if="status" :class="`celeste-avatar-status celeste-avatar-status-${status}`" />
  </AvatarRoot>
</template>

<style scoped lang="scss">
@use 'sass:map';
@use 'sass:math';

$fonts: (
  20: var(--subheading-xxs),
  24: var(--label-xs),
  32: var(--label-sm),
  40: var(--label-md),
  48: var(--label-lg),
  56: var(--label-lg),
  64: var(--title-h5-title),
  72: var(--title-h5-title),
  80: var(--title-h5-title),
);

.celeste-avatar {
  display: inline-flex;
  position: relative;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);
  text-transform: uppercase;
  user-select: none;

  &-image {
    width: 100%;
    height: 100%;
    border-radius: inherit;
    object-fit: cover;
  }

  :deep(i) {
    width: 56%;
    height: 56%;
  }

  @each $size, $font in $fonts {
    &-#{$size} {
      width: #{$size}px;
      height: #{$size}px;
      font: $font;

      .celeste-avatar-status {
        width: #{math.round($size * 0.15)}px;
        height: #{math.round($size * 0.15)}px;
        border-width: #{math.max(1, math.round($size * 0.05))}px;
        inset-block-end: #{math.round($size * 0.07)}px;
      }
    }
  }

  &-gray {
    background-color: var(--color-bg-soft-200);
    color: var(--color-text-sub-600);
  }

  @each $color in (yellow, blue, sky, purple, red) {
    &-#{$color} {
      background-color: var(--color-#{$color}-200);
      color: var(--color-#{$color}-950);
    }
  }

  &-status {
    position: absolute;
    box-sizing: content-box;
    inset-inline-end: -2px;
    border: 0 solid var(--color-bg-white-0);
    border-radius: var(--radius-full);

    @each $status, $state in (online: success, offline: faded, busy: error, away: away) {
      &-#{$status} {
        background-color: var(--color-state-#{$state}-base);
      }
    }
  }
}
</style>
