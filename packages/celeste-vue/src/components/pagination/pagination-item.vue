<script setup lang="ts">
import type { PaginationListItemProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { reactiveOmit } from '@vueuse/core';
import { clsx } from 'clsx';
import { PaginationListItem } from 'reka-ui';

export interface PaginationItemProps extends PaginationListItemProps {
  class?: HTMLAttributes['class'];
  isActive?: boolean;
  disabled?: boolean;
}

const props = defineProps<PaginationItemProps>();

const delegated = reactiveOmit(props, 'class', 'isActive', 'disabled');
</script>

<template>
  <PaginationListItem
    v-bind="disabled ? { ...delegated, disabled } : delegated"
    data-slot="pagination-item"
    :class="clsx('celeste-pagination-element', 'celeste-pagination-item', props.class, { 'celeste-pagination-item-active': props.isActive })"
  >
    <slot />
  </PaginationListItem>
</template>
