<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { computed } from 'vue';

export interface FileIconProps {
  name: string;
  size?: 'sm' | 'md';
  class?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<FileIconProps>(), {
  size: 'md',
});

const COLORS = {
  red: ['pdf'],
  blue: ['doc', 'docx', 'odt', 'rtf', 'epub'],
  green: ['xls', 'xlsx', 'ods', 'csv', 'tsv'],
  orange: ['ppt', 'pptx', 'odp', 'key'],
  purple: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'avif', 'heic', 'mp4', 'mov', 'webm', 'avi', 'mkv', 'mp3', 'wav', 'ogg', 'm4a'],
};

const extension = computed(() => props.name.match(/\.(\w{2,4})$/)?.[1].toLowerCase());

const color = computed(() => Object.entries(COLORS).find(([, extensions]) => extensions.includes(extension.value ?? ''))?.[0] ?? 'gray');
</script>

<template>
  <span
    :class="clsx('celeste-file-icon', `celeste-file-icon-size-${size}`, `celeste-file-icon-color-${color}`, props.class)"
    aria-hidden="true"
  >
    <svg viewBox="0 0 40 40" fill="none">
      <path d="M10 .75h15.5a2 2 0 0 1 1.4.6l9.75 9.75a2 2 0 0 1 .6 1.4V35A4.25 4.25 0 0 1 33 39.25H10A4.25 4.25 0 0 1 5.75 35V5A4.25 4.25 0 0 1 10 .75Z" />
      <path d="M26 1v7a4 4 0 0 0 4 4h7" />
    </svg>
    <span v-if="extension" class="celeste-file-icon-label">{{ extension }}</span>
  </span>
</template>

<style scoped lang="scss">
.celeste-file-icon {
  display: inline-block;
  position: relative;
  flex-shrink: 0;

  svg {
    display: block;
    width: 100%;
    height: 100%;
    stroke-width: 1.5;
    stroke: var(--color-stroke-sub-300);
    fill: var(--color-bg-white-0);
  }

  &-label {
    position: absolute;
    bottom: 6px;
    left: 0;
    padding: 0 3px;
    border-radius: var(--radius-4);
    background-color: var(--celeste-file-icon-color);
    color: var(--color-static-white);
    font: var(--subheading-xxs);
    font-weight: 600;
    line-height: 16px;
    text-transform: uppercase;
  }

  &-size-sm {
    width: 32px;
    height: 32px;

    .celeste-file-icon-label {
      bottom: 4px;
      padding: 0 2px;
      font-size: 10px;
      line-height: 14px;
    }
  }

  &-size-md {
    width: 40px;
    height: 40px;
  }

  &-color-red {
    --celeste-file-icon-color: var(--color-red-700);
  }

  &-color-blue {
    --celeste-file-icon-color: var(--color-blue-700);
  }

  &-color-green {
    --celeste-file-icon-color: var(--color-green-800);
  }

  &-color-orange {
    --celeste-file-icon-color: var(--color-orange-800);
  }

  &-color-purple {
    --celeste-file-icon-color: var(--color-purple-700);
  }

  &-color-gray {
    --celeste-file-icon-color: var(--color-neutral-600);
  }
}
</style>
