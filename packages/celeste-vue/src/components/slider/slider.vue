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
    v-bind="forwarded"
    :class="clsx('celeste-slider', props.class)"
    :dir="dir"
  >
    <SliderTrack class="celeste-slider-track">
      <SliderRange class="celeste-slider-range" />
    </SliderTrack>

    <SliderThumb
      v-for="(_, key) in modelValue"
      :key="key"
      class="celeste-slider-thumb"
    />
  </SliderRoot>
</template>

<style lang="scss">
.celeste-slider {
  display: flex;
  position: relative;
  align-items: center;
  cursor: pointer;
  user-select: none;
  touch-action: none;

  .celeste-slider-track {
    position: relative;
    flex-grow: 1;
    width: 100%;
    height: 4px;
    overflow: hidden;
    border-radius: var(--radius-full);
    background-color: var(--color-bg-soft-200);

    .celeste-slider-range {
      position: absolute;
      height: 100%;
      background-color: var(--color-primary-base);
    }
  }

  .celeste-slider-thumb {
    display: block;
    width: 16px;
    height: 16px;
    transition: outline-width var(--animation-fast) ease-out;
    border-radius: var(--radius-full);
    outline: 0 solid var(--color-primary-alpha-16);
    background-color: var(--color-static-white);
    box-shadow:
      0 0 0 1px rgb(0 0 0 / 10%),
      0 1px 3px rgb(0 0 0 / 22%);
    cursor: grab;

    &:hover,
    &:focus-visible {
      outline-width: 5px;
    }

    &:active {
      outline-width: 7px;
      cursor: grabbing;
    }
  }

  &[data-disabled] {
    cursor: default;

    .celeste-slider-range {
      background-color: var(--color-text-disabled-300);
    }

    .celeste-slider-thumb {
      outline: none;
      background-color: var(--color-bg-weak-50);
      box-shadow: 0 0 0 1px var(--color-stroke-sub-300);
      cursor: default;
    }
  }
}
</style>
