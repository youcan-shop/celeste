<script setup lang="ts">
import type { RatingRootEmits, RatingRootProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { reactiveOmit } from '@vueuse/core';
import clsx from 'clsx';
import { RatingItem, RatingItemIndicator, RatingRoot, useForwardPropsEmits } from 'reka-ui';
import { computed } from 'vue';
import { useDirection } from '@/composables/use-direction';

export interface RatingProps extends Pick<RatingRootProps, 'modelValue' | 'defaultValue' | 'clearable' | 'dir' | 'disabled' | 'name' | 'required'> {
  size?: 'sm' | 'md' | 'lg';
  color?: 'yellow' | 'primary';
  readonly?: boolean;
  class?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<RatingProps>(), {
  size: 'md',
  color: 'yellow',
});
const emits = defineEmits<RatingRootEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, 'size', 'color', 'readonly', 'class'), emits);

const dir = useDirection(() => props.dir);

const classes = computed(() => clsx(
  'celeste-rating',
  `celeste-rating-size-${props.size}`,
  `celeste-rating-color-${props.color}`,
  props.class,
));
</script>

<template>
  <div
    v-if="readonly"
    role="img"
    :aria-label="`${Number((modelValue ?? 0).toFixed(1))}/5`"
    :class="classes"
  >
    <i
      v-for="star in 5"
      :key="star"
      class="celeste-rating-star i-celeste-star-rounded-fill"
      :style="{ '--celeste-rating-fill': `${((modelValue ?? 0) - star + 1) * 100}%` }"
    />
  </div>
  <RatingRoot
    v-else
    v-slot="{ items }"
    v-bind="forwarded"
    hoverable
    :dir
    :class="classes"
  >
    <RatingItem
      v-for="item in items"
      :key="item"
      :item
      as-child
    >
      <RatingItemIndicator
        :step="item"
        :aria-label="`${item}/5`"
        class="celeste-rating-item"
      >
        <i class="celeste-rating-star i-celeste-star-rounded-fill" />
      </RatingItemIndicator>
    </RatingItem>
  </RatingRoot>
</template>

<style scoped lang="scss">
.celeste-rating {
  display: inline-flex;

  &-color-yellow {
    color: var(--color-state-away-base);
  }

  &-color-primary {
    color: var(--color-primary-base);
  }

  &-size-sm {
    --celeste-rating-size: 16px;
  }

  &-size-md {
    --celeste-rating-size: 20px;
  }

  &-size-lg {
    --celeste-rating-size: 24px;
  }

  :deep(.celeste-rating-item) {
    display: flex;
    padding: 0;
    border: none;
    border-radius: var(--radius-4);
    outline: none;
    background: none;
    color: inherit;
    cursor: pointer;

    &:focus-visible {
      box-shadow: var(--shadow-buttons-important-focus);
    }

    &:disabled {
      color: var(--color-text-disabled-300);
      cursor: default;
    }

    &[data-state='active'] .celeste-rating-star {
      --celeste-rating-fill: 100%;
    }
  }
}

.celeste-rating-star {
  flex-shrink: 0;
  width: var(--celeste-rating-size);
  height: var(--celeste-rating-size);
  margin-inline: 1px;
  background-image: linear-gradient(to right, currentcolor var(--celeste-rating-fill, 0%), var(--color-bg-soft-200) 0);

  &:dir(rtl) {
    background-image: linear-gradient(to left, currentcolor var(--celeste-rating-fill, 0%), var(--color-bg-soft-200) 0);
  }
}
</style>
