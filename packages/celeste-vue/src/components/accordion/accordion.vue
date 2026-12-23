<script setup lang="ts">
import type { AccordionRootEmits, AccordionRootProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { AccordionRoot, useForwardPropsEmits } from 'reka-ui';

export interface AccordionProps extends AccordionRootProps {
  class?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<AccordionProps>(), {
  collapsible: true,
});
const emits = defineEmits<AccordionRootEmits>();

const forwarded = useForwardPropsEmits(props, emits);
</script>

<template>
  <AccordionRoot v-bind="forwarded" :class="clsx('celeste-accordion', props.class)">
    <slot />
  </AccordionRoot>
</template>

<style scoped lang="scss">
.celeste-accordion {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
}
</style>
