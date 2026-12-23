<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';

export interface KbdProps {
  class?: HTMLAttributes['class'];
}

const props = defineProps<KbdProps>();
</script>

<template>
  <kbd dir="ltr" :class="clsx('celeste-kbd', props.class)">
    <slot />
  </kbd>
</template>

<style scoped>
.celeste-kbd {
  display: inline-flex;
  box-sizing: border-box;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding-inline: var(--spacing-4);
  border: 1px solid var(--color-stroke-soft-200);
  border-radius: var(--radius-4);
  background-color: var(--color-bg-white-0);
  color: var(--color-text-sub-600);
  font: var(--subheading-xs);
  white-space: nowrap;
}
</style>
