<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { useDelegatedProps } from '@/composables/use-delegated-props';

const props = defineProps<{
  class?: HTMLAttributes['class'];
  inline?: boolean;
}>();

const delegatedProps = useDelegatedProps(props, 'class');
</script>

<template>
  <span
    v-bind="delegatedProps"
    :class="clsx('celeste-text-input-affix', props.class)"
  >
    <slot />
  </span>
</template>

<style scoped lang="scss">
.celeste-text-input-affix {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  color: var(--celeste-text-input-affix-color);
  unicode-bidi: plaintext;

  &[inline='false'] {
    padding-inline: var(--input-affix-padding);
    background-color: var(--celeste-text-input-affix-background-color);
  }
}
</style>
