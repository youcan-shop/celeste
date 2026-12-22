<script setup lang="ts">
import type { DropdownMenuSeparatorProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import {
  DropdownMenuSeparator,

} from 'reka-ui';
import { useDelegatedProps } from '@/composables/use-delegated-props';

const props = defineProps<DropdownMenuSeparatorProps & {
  class?: HTMLAttributes['class'];
}>();

const delegatedProps = useDelegatedProps(props, 'class');
</script>

<template>
  <DropdownMenuSeparator v-bind="delegatedProps" :class="clsx('celeste-dropdown-menu-separator', props.class)" />
</template>

<style lang="scss" scoped>
.celeste-dropdown-menu-separator {
  width: 100%;
  height: 1px;
  margin-block: var(--spacing-2);
  background-color: var(--color-stroke-soft-200);
}
</style>
