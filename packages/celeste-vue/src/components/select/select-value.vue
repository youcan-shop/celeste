<script setup lang="ts">
import type { SelectValueProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { SelectValue } from 'reka-ui';
import { useDelegatedProps } from '@/composables/use-delegated-props';

const props = defineProps<SelectValueProps & { class?: HTMLAttributes['class'] }>();
const delegatedProps = useDelegatedProps(props, 'class');
</script>

<template>
  <SelectValue
    v-bind="delegatedProps"
    :class="clsx('celeste-select-value', props.class)"
  >
    <slot />
  </SelectValue>
</template>

<style scoped lang="scss">
.celeste-select-value {
  display: flex;
  align-items: center;
  overflow: hidden;
  color: var(--color-text-strong-950);
  font: var(--paragraph-sm);
  text-overflow: ellipsis;
  white-space: nowrap;
  gap: var(--spacing-8);

  &:not(:has(*)) {
    display: block;
    text-align: start;
  }

  &:deep(i),
  &:deep(~ i) {
    flex-shrink: 0;
    color: var(--color-icon-sub-600);
  }
}
</style>
