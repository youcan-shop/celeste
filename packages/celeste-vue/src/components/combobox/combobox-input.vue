<script setup lang="ts">
import type { ComboboxInputProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import type { TextInputProps } from '../text-input/text-input.vue';
import clsx from 'clsx';
import { ComboboxInput } from 'reka-ui';
import { computed } from 'vue';
import TextInput from '../text-input/text-input.vue';

const props = defineProps<ComboboxInputProps & {
  class?: HTMLAttributes['class'];
  textInputProps?: Partial<TextInputProps>;
  searchable?: boolean;
  placeholder?: string;
}>();

const model = defineModel<string | undefined>();

const comboboxInputProps = computed(() => {
  const { class: _class, textInputProps: _textInputProps, placeholder: _placeholder, ...rest } = props;
  return rest;
});

const textInputProps = computed((): TextInputProps => {
  return {
    type: 'search',
    size: 'xs',
    placeholder: props.placeholder ?? 'Search',
    ...props.textInputProps,
  };
});
</script>

<template>
  <ComboboxInput
    v-bind="comboboxInputProps"
    :class="clsx('celeste-dropdown-input', props.class)"
    :readonly="!props.searchable"
    as="div"
  >
    <TextInput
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
.celeste-dropdown-input {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  background-color: var(--color-bg-white-0);

  &:deep(.celeste-text-input-wrapper) {
    width: 100%;
    padding-inline: var(--spacing-6);
    border: none;
    border-radius: var(--radius-6);
    outline: none;
    box-shadow: none;
    gap: var(--spacing-8);
  }
}
</style>
