<script setup lang="ts">
import type { ComboboxInputProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import type { TextInputProps } from '../text-input/text-input.vue';
import { reactiveOmit } from '@vueuse/core';
import clsx from 'clsx';
import { ComboboxInput, injectComboboxRootContext, useForwardProps } from 'reka-ui';
import { computed, onBeforeUnmount, onMounted, useTemplateRef } from 'vue';
import TextInput from '../text-input/text-input.vue';

const props = defineProps<ComboboxInputProps & {
  class?: HTMLAttributes['class'];
  textInputProps?: Partial<TextInputProps>;
  searchable?: boolean;
  placeholder?: string;
}>();

const model = defineModel<string | undefined>();

const comboboxInputProps = useForwardProps(reactiveOmit(props, 'class', 'textInputProps', 'placeholder'));

const textInputProps = computed((): TextInputProps => {
  return {
    type: 'search',
    size: 'xs',
    placeholder: props.placeholder ?? 'Search',
    ...props.textInputProps,
  };
});

const root = injectComboboxRootContext();
const textInput = useTemplateRef('textInput');

onMounted(() => root.onInputElementChange(textInput.value?.$el.control));

onBeforeUnmount(() => {
  model.value = '';
});
</script>

<template>
  <ComboboxInput
    v-bind="comboboxInputProps"
    :class="clsx('celeste-dropdown-input', props.class)"
    :readonly="!props.searchable"
    as-child
  >
    <TextInput
      ref="textInput"
      v-bind="textInputProps"
      v-model="model"
      :readonly="!props.searchable"
      :style="!props.searchable ? 'opacity: 0; height: 1px; padding: 0; border: none;' : ''"
    >
      <template #leadingIcon>
        <i i-celeste-search-2-line />
      </template>
    </TextInput>
  </ComboboxInput>
</template>

<style lang="scss" scoped>
.celeste-dropdown-input.celeste-text-input-wrapper {
  width: 100%;
  padding-inline: var(--spacing-6);
  border: none;
  border-radius: var(--radius-6);
  outline: none;
  box-shadow: none;
  gap: var(--spacing-8);
}
</style>
