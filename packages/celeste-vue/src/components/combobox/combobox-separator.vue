<script setup lang="ts">
import type { ComboboxSeparatorProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { ComboboxSeparator } from 'reka-ui';
import { computed } from 'vue';

const props = defineProps<ComboboxSeparatorProps & { class?: HTMLAttributes['class'] }>();

const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props;

  return delegated;
});
</script>

<template>
  <ComboboxSeparator
    v-bind="delegatedProps"
    :class="clsx('celeste-dropdown-separator', props.class)"
  >
    <slot />
  </ComboboxSeparator>
</template>

<style lang="scss" scoped>
 .celeste-dropdown-separator {
  width: 100%;
  height: 1px;
  margin-block: var(--spacing-2);
  background-color: var(--color-stroke-soft-200);
}
</style>
