<script setup lang="ts">
import type { ListboxItemEmits, PrimitiveProps } from 'reka-ui';
import { ListboxItem } from 'reka-ui';
import { injectCommandMenuContext } from './context';

export interface CommandMenuItemProps {
  label: string;
  icon?: string;
  disabled?: boolean;
  as?: PrimitiveProps['as'];
}

defineProps<CommandMenuItemProps>();
defineEmits<ListboxItemEmits>();

const { matches } = injectCommandMenuContext();
</script>

<template>
  <ListboxItem
    v-if="matches(label)"
    :value="label"
    :disabled="disabled"
    :as="as"
    class="celeste-command-menu-item"
    @select="$emit('select', $event)"
  >
    <i v-if="icon" :class="icon" />
    <span class="celeste-command-menu-label">{{ label }}</span>
    <span v-if="$slots.suffix" class="celeste-command-menu-suffix"><slot name="suffix" /></span>
  </ListboxItem>
</template>

<style scoped lang="scss">
.celeste-command-menu-item {
  display: flex;
  box-sizing: border-box;
  align-items: center;
  min-height: 32px;
  padding: var(--spacing-6) var(--spacing-8);
  border-radius: var(--radius-6);
  outline: none;
  color: var(--color-text-strong-950);
  font: var(--paragraph-sm);
  text-decoration: none;
  cursor: pointer;
  gap: var(--spacing-8);

  i {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    color: var(--color-icon-sub-600);
  }

  &[data-highlighted] {
    background-color: var(--color-bg-weak-50);
  }

  &[data-disabled] {
    color: var(--color-text-disabled-300);
    pointer-events: none;

    i {
      color: inherit;
    }
  }
}

.celeste-command-menu-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.celeste-command-menu-suffix {
  flex-shrink: 0;
  color: var(--color-text-soft-400);
  font: var(--paragraph-xs);
}
</style>
