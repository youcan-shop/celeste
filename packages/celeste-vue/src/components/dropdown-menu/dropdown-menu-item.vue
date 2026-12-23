<script setup lang="ts">
import type { AcceptableValue, DropdownMenuItemProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { DropdownMenuCheckboxItem, DropdownMenuItem, DropdownMenuRadioItem, useForwardPropsEmits } from 'reka-ui';
import { computed } from 'vue';
import { useDelegatedProps } from '@/composables/use-delegated-props';

const props = withDefaults(
  defineProps<DropdownMenuItemProps & {
    class?: HTMLAttributes['class'];
    modelValue?: boolean;
    value?: AcceptableValue;
  }>(),
  { modelValue: undefined },
);
const emits = defineEmits<{ 'select': [event: Event]; 'update:modelValue': [value: boolean] }>();

const delegatedProps = useDelegatedProps(props, 'class');

const forwarded = useForwardPropsEmits(delegatedProps, emits);

const toggle = computed(() => props.modelValue !== undefined);
const choice = computed(() => props.value !== undefined);
</script>

<template>
  <component
    :is="toggle ? DropdownMenuCheckboxItem : choice ? DropdownMenuRadioItem : DropdownMenuItem"
    v-bind="forwarded"
    :class="clsx(
      'celeste-dropdown-menu-item',
      props.class,
    )"
    @select="toggle && $event.preventDefault()"
  >
    <div v-if="$slots.prefix" class="celeste-dropdown-menu-item-prefix">
      <slot name="prefix" />
    </div>
    <div class="celeste-dropdown-menu-item-body">
      <slot />
    </div>
    <div v-if="$slots.suffix" class="celeste-dropdown-menu-item-suffix">
      <slot name="suffix" />
    </div>
    <i v-if="toggle || choice" class="celeste-dropdown-menu-item-check i-celeste-check-line" />
  </component>
</template>

<style lang="scss" scoped>
.celeste-dropdown-menu-item {
  display: flex;
  box-sizing: border-box;
  flex-shrink: 0;
  align-items: center;
  min-height: 32px;
  padding: var(--spacing-6) var(--spacing-8);
  transition: background-color var(--animation-fast) ease-out;
  border-radius: var(--radius-6);
  background: var(--color-bg-white-0);
  color: var(--color-text-strong-950);
  font: var(--paragraph-sm);
  text-decoration: none;
  cursor: pointer;
  gap: var(--spacing-8);

  i {
    color: var(--color-icon-sub-600);
  }

  .celeste-dropdown-menu-item-check {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
  }

  &[data-state='unchecked'] .celeste-dropdown-menu-item-check {
    visibility: hidden;
  }

  &:focus-visible,
  &:not([data-disabled]):hover,
  &[data-highlighted] {
    outline: none;
    background: var(--color-bg-weak-50);
  }

  .celeste-dropdown-menu-item-body {
    display: flex;
    flex: 1;
    align-items: center;
    gap: var(--spacing-4);
  }

  .celeste-dropdown-menu-item-prefix,
  .celeste-dropdown-menu-item-suffix {
    display: flex;
    align-items: center;
    justify-content: center;
    height: fit-content;
    color: var(--color-icon-sub-600);

    &:deep(i) {
      color: var(--color-icon-sub-600);
    }
  }

  &[data-disabled] {
    color: var(--color-text-disabled-300);
    pointer-events: none;

    .celeste-dropdown-menu-item-check {
      color: var(--color-icon-disabled-300);
    }

    .celeste-dropdown-menu-item-prefix,
    .celeste-dropdown-menu-item-suffix {
      color: var(--color-text-disabled-300);

      :deep(i) {
        color: var(--color-icon-disabled-300);
      }
    }
  }
}
</style>
