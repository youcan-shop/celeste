<script setup lang="ts">
import type { SliderRootEmits, SliderRootProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { SliderRange, SliderRoot, SliderThumb, SliderTrack, useForwardPropsEmits } from 'reka-ui';
import { useDelegatedProps } from '@/composables/use-delegated-props';
import { useDirection } from '@/composables/use-direction';

const props = defineProps<Omit<SliderRootProps, 'orientation'> & { class?: HTMLAttributes['class'] }>();
const emits = defineEmits<SliderRootEmits>();

const delegatedProps = useDelegatedProps(props, 'class');
const forwarded = useForwardPropsEmits(delegatedProps, emits);

const dir = useDirection(() => props.dir);
</script>

<template>
  <SliderRoot
    v-slot="{ modelValue: values }"
    v-bind="forwarded"
    :class="clsx('celeste-slider', props.class)"
    :dir="dir"
  >
    <SliderTrack class="celeste-slider-track">
      <SliderRange class="celeste-slider-range" />
    </SliderTrack>

    <SliderThumb
      v-for="(_, key) in values"
      :key="key"
      :aria-label="values?.length === 1 ? $attrs['aria-label'] as string : undefined"
      class="celeste-slider-thumb"
    />
  </SliderRoot>
</template>

<style lang="scss">
.celeste-slider {
  --celeste-slider-color: var(--color-primary-base);

  display: flex;
  position: relative;
  align-items: center;
  cursor: pointer;
  user-select: none;
  touch-action: none;

  &:hover {
    --celeste-slider-color: var(--color-primary-darker);
  }

  .celeste-slider-track {
    position: relative;
    flex-grow: 1;
    width: 100%;
    height: 6px;
    overflow: hidden;
    border-radius: var(--radius-full);
    background-color: var(--color-bg-soft-200);

    .celeste-slider-range {
      position: absolute;
      height: 100%;
      transition: background-color var(--animation-fast) ease-out;
      background-color: var(--celeste-slider-color);
    }
  }

  .celeste-slider-thumb {
    --celeste-slider-edge: var(--color-stroke-sub-300);

    display: block;
    box-sizing: border-box;
    width: 16px;
    height: 16px;
    transition-property: background-color, box-shadow, scale;
    transition-duration: var(--animation-fast);
    transition-timing-function: ease-out;
    border: 5px solid var(--color-static-white);
    border-radius: var(--radius-full);
    outline: none;
    background-clip: padding-box;
    background-color: var(--celeste-slider-color);
    box-shadow:
      0 0 0 1px var(--celeste-slider-edge),
      0 1px 2px 1px rgb(14 18 27 / 10%);

    &:focus {
      --celeste-slider-edge: var(--celeste-slider-color);
    }
  }

  &:active .celeste-slider-thumb:focus {
    scale: 0.833;
  }

  &[data-disabled] {
    --celeste-slider-color: var(--color-bg-sub-300);

    cursor: not-allowed;

    .celeste-slider-thumb {
      border-color: var(--color-bg-white-0);
      box-shadow: 0 0 0 1px var(--celeste-slider-edge);
    }
  }
}
</style>
