<script setup lang="ts">
import type { ComboboxRootEmits, ComboboxRootProps } from 'reka-ui';
import type { BadgeProps } from '../badge/badge.vue';
import type { ComboboxItemPropsType } from './combobox-item.vue';

import { ComboboxVirtualizer, useForwardPropsEmits } from 'reka-ui';
import { computed } from 'vue';
import Badge from '../badge/badge.vue';
import ComboboxAnchor from './combobox-anchor.vue';
import ComboboxEmpty from './combobox-empty.vue';
import ComboboxGroup from './combobox-group.vue';
import ComboboxInput from './combobox-input.vue';
import ComboboxItem from './combobox-item.vue';
import ComboboxList from './combobox-list.vue';
import ComboboxRoot from './combobox-root.vue';
import ComboboxSeparator from './combobox-separator.vue';
import ComboboxTrigger from './combobox-trigger.vue';

export interface ComboboxPropsType extends ComboboxRootProps {
  options: ComboboxItemPropsType[];
  valueBy?: string;
  labelBy?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  searchTerm?: string;
  type?: 'normal' | 'compact' | 'inline' | 'compact-input';
  size?: 'xs' | 'sm' | 'md';
  emptyLabel?: string;
  badgeProps?: BadgeProps;
  searchable?: boolean;
  class?: string;
}

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<ComboboxPropsType>(), {
  placeholder: 'Select',
  size: 'sm',
});
const emits = defineEmits<ComboboxRootEmits>();
const searchTerm = defineModel<string>('searchTerm');

const delegatedProps = computed(() => {
  const {
    open,
    options,
    valueBy,
    labelBy,
    placeholder,
    searchPlaceholder,
    type,
    size,
    emptyLabel,
    badgeProps,
    searchable,
    searchTerm: _searchTerm,
    class: _class,
    ...delegated
  } = props;

  return delegated;
});

const forwarded = useForwardPropsEmits(delegatedProps, emits);

const model = computed(() => props.modelValue as ComboboxItemPropsType[] | ComboboxItemPropsType | undefined);

const label = computed(() => {
  if (!model.value)
    return props.placeholder;

  if (Array.isArray(model.value)) {
    if (model.value.length === 0)
      return props.placeholder;

    return model.value
      .map(item => props.labelBy
        ? item[props.labelBy as keyof ComboboxItemPropsType]
        : item.label)
      .join(', ');
  }

  return props.labelBy ? model.value[props.labelBy as keyof ComboboxItemPropsType] : model.value.label;
});

function isSelected(value: ComboboxItemPropsType['value']): boolean | undefined {
  if (!Array.isArray(props.modelValue) || !props.multiple)
    return;

  if (value === undefined || value === null)
    return false;

  return props.modelValue.some((selectedItem: ComboboxItemPropsType) => {
    const { value: selectedValue } = selectedItem;

    if (
      props.valueBy
      && typeof value === 'object' && value !== null
      && typeof selectedValue === 'object' && selectedValue !== null
      && Object.hasOwn(value, props.valueBy)
      && Object.hasOwn(selectedValue, props.valueBy)
    ) {
      return (value as Record<string, any>)[props.valueBy] === (selectedValue as Record<string, any>)[props.valueBy];
    }

    return selectedValue === value;
  });
}

function filterFunction(list: any[], searchTerm: string) {
  return list.filter((option: ComboboxItemPropsType) => {
    const { value, label } = option;

    if (!value || !label)
      return false;

    if (
      props.valueBy
      && typeof value === 'object'
      && props.valueBy in value
    ) {
      return String(value[props.valueBy]).toLowerCase().includes(searchTerm.toLowerCase())
        || label.toString().toLowerCase().includes(searchTerm.toLowerCase());
    }

    return value.toString().toLowerCase().includes(searchTerm.toLowerCase())
      || label.toString().toLowerCase().includes(searchTerm.toLowerCase());
  });
}

const mergedBadgeProps = computed(() => ({
  ...props.badgeProps,
  disabled: props.disabled,
}));

const filteredOptions = computed(() => props.ignoreFilter
  ? props.options
  : filterFunction(props.options, searchTerm.value ?? ''));

const virtual = props.options.length > 50;

function itemProps(option: ComboboxItemPropsType) {
  return {
    label: option.label,
    sublabel: option.sublabel,
    description: option.description,
    checkbox: props.multiple,
    value: option,
    selected: isSelected(option.value),
  };
}
</script>

<template>
  <ComboboxRoot
    v-bind="forwarded"
    ignore-filter
  >
    <ComboboxAnchor as-child>
      <ComboboxTrigger
        :type="type"
        :filled="!!model"
        :size="size"
        :class="props.class"
      >
        <div v-if="model && !Array.isArray(model) && (model.icon || model.image)" class="celeste-dropdown-anchor-trigger-prefix">
          <div class="celeste-dropdown-anchor-trigger-prefix-selected">
            <i v-if="model.icon" :class="model.icon" />
            <div v-if="model.image">
              <slot name="image" v-bind="{ selected: model }">
                <img
                  :src="model.image"
                  alt="Selected option"
                  class="selected-dropdown-image"
                >
              </slot>
            </div>
          </div>
        </div>

        <div v-else-if="$slots.prefix" class="celeste-dropdown-anchor-trigger-prefix">
          <slot
            name="prefix"
            class="celeste-dropdown-anchor-trigger-prefix-default"
          />
        </div>

        <div class="celeste-dropdown-trigger-label">
          <span>
            {{ label }}
          </span>
          <span v-if="mergedBadgeProps && badgeProps" class="celeste-input-badge">
            <Badge v-bind="mergedBadgeProps" />
          </span>
        </div>
        <div class="celeste-dropdown-trigger">
          <i class="i-celeste-arrow-down-s-line" />
        </div>
      </ComboboxTrigger>
    </ComboboxAnchor>

    <ComboboxList>
      <div class="celeste-dropdown-inner-input" :class="{ 'sr-only': !searchable }">
        <ComboboxInput
          v-model="searchTerm"
          :searchable="searchable"
          :placeholder="searchPlaceholder"
        />
        <ComboboxSeparator v-if="searchable" />
      </div>

      <ComboboxEmpty>
        <template v-if="emptyLabel" #default>
          {{ emptyLabel }}
        </template>
      </ComboboxEmpty>

      <ComboboxVirtualizer
        v-if="virtual"
        v-slot="{ option, virtualizer, virtualItem }"
        class="celeste-dropdown-virtualizer"
        :options="filteredOptions"
        :estimate-size="34"
        :text-content="(option: ComboboxItemPropsType) => option.label"
      >
        <ComboboxItem
          v-bind="itemProps(option)"
          :ref="(item: any) => item && virtualizer.resizeItem(virtualItem.index, item.$el.offsetHeight + 2)"
          class="celeste-dropdown-item-virtual"
        >
          <template v-if="option.icon || option.image" #prefix>
            <i v-if="option.icon" :class="option.icon" />
            <img
              v-if="option.image"
              :src="option.image"
              alt="option"
              class="celeste-dropdown-item-image"
            >
          </template>
        </ComboboxItem>
      </ComboboxVirtualizer>

      <ComboboxGroup v-else>
        <ComboboxItem
          v-for="option in filteredOptions"
          :key="option.label"
          v-bind="itemProps(option)"
        >
          <template v-if="option.icon || option.image" #prefix>
            <i v-if="option.icon" :class="option.icon" />
            <img
              v-if="option.image"
              :src="option.image"
              alt="option"
              class="celeste-dropdown-item-image"
            >
          </template>
        </ComboboxItem>
      </ComboboxGroup>
    </ComboboxList>
  </ComboboxRoot>
</template>

<style lang="scss" scoped>
* {
  box-sizing: border-box;
}

.celeste-dropdown-anchor-trigger-prefix {
  display: flex;
  align-items: center;
  justify-content: center;

  &-selected {
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.celeste-dropdown-item-image,
.selected-dropdown-image {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  max-width: none;
  height: 20px;
  object-fit: cover;
  border-radius: var(--radius-full);
}

.celeste-dropdown-virtualizer {
  flex-shrink: 0;
}

.celeste-dropdown-item-virtual {
  box-sizing: border-box;
  width: 100%;
}

.celeste-dropdown-trigger-label {
  display: flex;
  flex: 1 0 0;
  align-items: center;
  justify-content: space-between;
  width: 0; // A little css hack to make text-overflow ellipsis work
  background: inherit;
  color: var(--color-text-sub-600);
  font: var(--paragraph-sm);
  cursor: pointer;
  gap: var(--spacing-8);

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    unicode-bidi: plaintext;
  }
}

.celeste-dropdown-trigger {
  display: flex;
  place-items: center center;
  transition-property: transform;
  transition-duration: var(--animation-fast);
  transition-timing-function: ease-out;
  border: none;
  background: none;
  color: var(--color-icon-soft-400);
  cursor: pointer;
}

.celeste-dropdown-inner-input {
  display: flex;
  position: sticky;
  z-index: 50;
  top: 0;
  flex-direction: column;
  gap: var(--spacing-2);
  background-color: var(--color-bg-white-0);

  &.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    border: 0;
    white-space: nowrap;
  }
}
</style>
