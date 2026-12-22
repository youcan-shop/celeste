<script setup lang="ts">
import type { InputHTMLAttributes } from 'vue';
import { useDropZone } from '@vueuse/core';
import clsx from 'clsx';
import { computed, useTemplateRef } from 'vue';
import Button from '@/components/button/button.vue';

export interface FileUploadAreaProps {
  label?: string;
  description?: string;
  labelOnDrop?: string;
  triggerLabel?: string;
  maxSize?: number;
  maxFiles?: number;
  multiple?: boolean;
  icon?: string;
  accept?: InputHTMLAttributes['accept'];
  onTriggerClick?: () => void;
  class?: InputHTMLAttributes['class'];
}

export interface FileError {
  message: string;
  type: 'size' | 'type' | 'count';
  files: File[];
}

export interface FileUploadAreaEmit {
  error: [error: FileError];
}

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<FileUploadAreaProps>(), {
  icon: 'i-celeste-upload-cloud-2-line',
  label: 'Choose a file or drag & drop it here.',
  description: 'JPEG, PNG, PDF, and MP4 formats, up to 2 MB.',
  triggerLabel: 'Browse Files',
  labelOnDrop: 'Drop file to upload',
  multiple: false,
  maxSize: 2000,
  maxFiles: 5,
});

const emit = defineEmits<FileUploadAreaEmit>();

const files = defineModel<File[]>({ default: () => [] });

const dropZoneRef = useTemplateRef<HTMLElement>('dropZoneRef');
const { isOverDropZone } = useDropZone(dropZoneRef, { onDrop });

const uploadComponent = computed(() => {
  return props.onTriggerClick ? 'div' : 'label';
});

function handleUpload(e: Event) {
  addFiles(Array.from((e.target as HTMLInputElement).files ?? []));
}

function onDrop(droppedFiles: File[] | null) {
  if (droppedFiles?.length)
    addFiles(droppedFiles);
}

function addFiles(newFiles: File[]) {
  const limit = props.multiple ? props.maxFiles : 1;
  const rejectedFiles = newFiles.slice(limit);

  if (rejectedFiles.length > 0) {
    emit('error', {
      message: 'Files exceeded upload limit',
      type: 'count',
      files: rejectedFiles,
    });
  }

  files.value = newFiles.slice(0, limit).filter(isValidFile);
}

function isAccepted(file: File): boolean {
  const types = (props.accept ?? '').toLowerCase().split(',').map(type => type.trim()).filter(Boolean);

  return !types.length || types.some((type) => {
    if (type.startsWith('.'))
      return file.name.toLowerCase().endsWith(type);

    return type.endsWith('/*') ? file.type.startsWith(type.slice(0, -1)) : file.type === type;
  });
}

function isValidFile(file: File): boolean {
  const maxBytes = props.maxSize * 1024;

  if (file.size > maxBytes) {
    emit('error', {
      message: `File too large: ${file.name}`,
      type: 'size',
      files: [file],
    });

    return false;
  }

  if (!isAccepted(file)) {
    emit('error', {
      message: 'Unsupported type',
      type: 'type',
      files: [file],
    });

    return false;
  }

  return true;
}

function handleTriggerClick(e: Event) {
  if (props.onTriggerClick) {
    e.preventDefault();
    props.onTriggerClick();
  }
}
</script>

<template>
  <component
    :is="uploadComponent"
    ref="dropZoneRef"
    v-bind="onTriggerClick ? $attrs : {}"
    :class="clsx(
      'celeste-file-upload-area',
      props.class,
    )"
    :data-over-drop-zone="isOverDropZone"
    @click="handleTriggerClick"
  >
    <i :class="icon" />
    <div class="celeste-file-upload-area-content">
      <span class="celeste-file-upload-area-label">
        {{ isOverDropZone ? labelOnDrop : label }}
      </span>
      <span
        v-if="!isOverDropZone"
        class="celeste-file-upload-area-description"
      >
        {{ description }}
      </span>
    </div>
    <Button
      v-if="!isOverDropZone"
      as-child
      intent="neutral"
      variant="stroke"
      size="xs"
      class="celeste-file-upload-area-trigger"
    >
      <span>{{ triggerLabel }}</span>
    </Button>
    <input
      v-if="!onTriggerClick"
      v-bind="$attrs"
      type="file"
      :multiple="multiple"
      :accept="accept"
      @change="handleUpload"
    >
  </component>
</template>

<style scoped lang="scss">
.celeste-file-upload-area {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 204px;
  gap: calc(var(--spacing-10) * 2);
  padding: calc(var(--spacing-16) * 2);
  transition: background-color var(--animation-normal) ease-out;
  border: 1px dashed var(--color-stroke-sub-300);
  border-radius: var(--radius-12);
  background-color: var(--color-bg-white-0);
  cursor: pointer;

  &:hover {
    background-color: var(--color-bg-weak-50);
  }

  & > i {
    width: 24px;
    height: 24px;
    color: var(--color-icon-sub-600);
  }

  .celeste-file-upload-area-content {
    display: grid;
    gap: var(--spacing-6);
    text-align: center;

    .celeste-file-upload-area-label {
      color: var(--color-text-strong-950);
      font: var(--label-sm);
    }

    .celeste-file-upload-area-description {
      color: var(--color-text-sub-600);
      font: var(--label-xs);
    }
  }

  .celeste-file-upload-area-trigger {
    background-color: var(--color-bg-white-0) !important;

    &:hover {
      background-color: transparent !important;
      box-shadow: none !important;
    }
  }

  & > input[type='file'] {
    position: absolute;
    opacity: 0;
    scale: 0;
  }

  &[data-over-drop-zone='true'] {
    background-color: var(--color-bg-weak-50);
  }
}
</style>
