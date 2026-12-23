<script setup lang="ts">
import { useMutationObserver } from '@vueuse/core';
import { DialogTitle, ListboxContent, ListboxFilter, ListboxRoot, useFilter, useId, VisuallyHidden } from 'reka-ui';
import { ref, useTemplateRef, watch } from 'vue';
import { useDirection } from '@/composables/use-direction';
import ModalContent from '../modal/modal-content.vue';
import Modal from '../modal/modal.vue';
import { provideCommandMenuContext } from './context';

export interface CommandMenuProps {
  title: string;
  placeholder?: string;
  emptyLabel?: string;
  ignoreFilter?: boolean;
  loading?: boolean;
}

const props = defineProps<CommandMenuProps>();
const open = defineModel<boolean>('open');
const search = defineModel<string>('search', { default: '' });

const dir = useDirection();
const listId = useId(undefined, 'celeste-command-menu');
const listbox = useTemplateRef('listbox');
const list = useTemplateRef('list');
const moved = ref(false);
const { contains } = useFilter({ sensitivity: 'base' });

provideCommandMenuContext({
  matches: label => props.ignoreFilter || contains(label, search.value.trim()),
});

watch(open, (value) => {
  if (value)
    search.value = '';
});

watch(search, () => moved.value = false);

watch(listbox, value => value?.highlightFirstItem());

useMutationObserver(list, () => {
  if (!moved.value || !listbox.value?.highlightedElement?.isConnected)
    listbox.value?.highlightFirstItem();
}, { childList: true, subtree: true });
</script>

<template>
  <Modal v-model:open="open">
    <ModalContent :style="{ width: '520px', marginTop: '64px', borderRadius: 'var(--radius-12)' }">
      <VisuallyHidden as-child>
        <DialogTitle>{{ title }}</DialogTitle>
      </VisuallyHidden>
      <ListboxRoot
        ref="listbox"
        class="celeste-command-menu"
        highlight-on-hover
        :dir="dir"
        @update:model-value="open = false"
        @pointerleave.capture.stop
      >
        <label class="celeste-command-menu-search" @mousedown.self.prevent>
          <i :class="loading ? 'i-celeste-loader-4-line' : 'i-celeste-search-line'" @mousedown.prevent />
          <ListboxFilter
            v-model="search"
            class="celeste-command-menu-input"
            role="combobox"
            aria-expanded="true"
            autocomplete="off"
            :aria-controls="listId"
            :aria-label="title"
            :placeholder="placeholder"
            @keydown.up.down="moved = true"
            @keydown.enter.capture="loading && !moved && $event.stopPropagation()"
          />
        </label>
        <ListboxContent
          :id="listId"
          ref="list"
          class="celeste-command-menu-list"
          :aria-label="title"
          :aria-busy="loading"
          @pointermove="moved = true"
          @mousedown.prevent
        >
          <slot />
        </ListboxContent>
        <div
          v-if="emptyLabel"
          role="status"
          class="celeste-command-menu-empty"
          @mousedown.prevent
        >
          <span :style="{ visibility: loading ? 'hidden' : undefined }">{{ emptyLabel }}</span>
        </div>
        <div
          v-if="$slots.footer"
          class="celeste-command-menu-footer"
          @mousedown.prevent
        >
          <slot name="footer" />
        </div>
      </ListboxRoot>
    </ModalContent>
  </Modal>
</template>

<style scoped lang="scss">
.celeste-command-menu {
  display: flex;
  flex-direction: column;
  max-height: min(400px, calc(100dvh - 96px));

  &-search {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    height: 40px;
    padding-inline: var(--spacing-12);
    cursor: text;
    gap: var(--spacing-8);

    i {
      flex-shrink: 0;
      width: 16px;
      height: 16px;
      color: var(--color-icon-soft-400);
    }

    .i-celeste-loader-4-line {
      animation: celeste-command-menu-spin 1s linear infinite;
    }
  }

  &-input {
    width: 100%;
    min-width: 0;
    padding: 0;
    border: 0;
    outline: none;
    background: none;
    box-shadow: none;
    color: var(--color-text-strong-950);
    font: var(--paragraph-sm);

    &::placeholder {
      color: var(--color-text-soft-400);
    }
  }

  &-list {
    overflow-y: auto;
    border-top: 1px solid var(--color-stroke-soft-200);
    outline: none;
    scroll-padding-block: var(--spacing-32) var(--spacing-4);

    &:not(:has([role='option'])) {
      display: none;
    }

    &:has([role='option']) + .celeste-command-menu-empty {
      display: none;
    }
  }

  &-empty {
    padding: var(--spacing-20) var(--spacing-12);
    border-top: 1px solid var(--color-stroke-soft-200);
    color: var(--color-text-sub-600);
    font: var(--paragraph-sm);
    text-align: center;
  }

  &-footer {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    min-height: 36px;
    padding-inline: var(--spacing-12);
    border-top: 1px solid var(--color-stroke-soft-200);
    color: var(--color-text-sub-600);
    font: var(--paragraph-xs);
    gap: var(--spacing-12);

    :deep(kbd) {
      display: inline-flex;
      box-sizing: border-box;
      align-items: center;
      justify-content: center;
      min-width: 18px;
      height: 18px;
      margin-inline-end: var(--spacing-4);
      padding-inline: var(--spacing-4);
      border: 1px solid var(--color-stroke-soft-200);
      border-radius: var(--radius-4);
      background-color: var(--color-bg-weak-50);
      font: inherit;
    }
  }
}

@keyframes celeste-command-menu-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
