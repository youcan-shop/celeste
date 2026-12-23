<script setup lang="ts">
import type { DropdownMenuRadioGroupEmits, DropdownMenuRadioGroupProps } from 'reka-ui';
import { DropdownMenuRadioGroup, useForwardPropsEmits } from 'reka-ui';

const props = defineProps<DropdownMenuRadioGroupProps>();
const emits = defineEmits<DropdownMenuRadioGroupEmits>();

const forwarded = useForwardPropsEmits(props, emits);
</script>

<template>
  <DropdownMenuRadioGroup class="celeste-dropdown-menu-group" v-bind="forwarded">
    <slot />
  </DropdownMenuRadioGroup>
</template>

<style lang="scss" scoped>
.celeste-dropdown-menu-group {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}
</style>
