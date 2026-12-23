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
  display: flex;
  flex-direction: column;
  padding: var(--spacing-4);
  gap: var(--spacing-2);

  &:not(:has([role='option'])) {
    display: none;
  }

  & + & {
    border-top: 1px solid var(--color-stroke-soft-200);
  }
}

.celeste-command-menu-heading {
  padding: var(--spacing-6) var(--spacing-8) var(--spacing-4);
  color: var(--color-text-sub-600);
  font: var(--label-xs);
}
</style>
