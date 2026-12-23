<script setup lang="ts">
import { ListboxGroup, ListboxGroupLabel } from 'reka-ui';

export interface CommandMenuGroupProps {
  heading?: string;
}

defineProps<CommandMenuGroupProps>();
</script>

<template>
  <ListboxGroup class="celeste-command-menu-group">
    <ListboxGroupLabel v-if="heading" class="celeste-command-menu-heading">
      {{ heading }}
    </ListboxGroupLabel>
    <slot />
  </ListboxGroup>
</template>

<style scoped lang="scss">
.celeste-command-menu-group {
  padding: var(--spacing-12) var(--spacing-8);

  &:not(:has([role='option'])) {
    display: none;
  }

  & + & {
    border-top: 1px solid var(--color-stroke-soft-200);
  }
}

.celeste-command-menu-heading {
  padding: var(--spacing-4) var(--spacing-12) var(--spacing-8);
  color: var(--color-text-sub-600);
  font: var(--label-xs);
}
</style>
