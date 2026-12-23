<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import clsx from 'clsx';
import { Drawer, DrawerContent } from '@/components/drawer';
import { SIDEBAR_WIDTH_MOBILE, useSidebar } from '@/composables/use-sidebar';

export interface SidebarProps {
  mobileSide?: 'left' | 'right';
  variant?: 'sidebar' | 'floating' | 'inset';
  collapsible?: 'offcanvas' | 'icon' | 'none';
  class?: HTMLAttributes['class'];
}

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<SidebarProps>(), {
  mobileSide: 'right',
  variant: 'sidebar',
  collapsible: 'offcanvas',
});

const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
</script>

<template>
  <Drawer
    v-if="isMobile"
    :side="mobileSide"
    :open="openMobile"
    @update:open="setOpenMobile"
  >
    <DrawerContent
      data-sidebar="sidebar"
      data-mobile="true"
      :class="clsx('celeste-sidebar-mobile', props.class)"
      :style="{
        '--sidebar-width': SIDEBAR_WIDTH_MOBILE,
      }"
      v-bind="$attrs"
    >
      <div class="celeste-sidebar-mobile-content">
        <slot />
      </div>
    </DrawerContent>
  </Drawer>

  <div
    v-else
    class="celeste-sidebar-desktop"
    :data-state="collapsible === 'none' ? undefined : state"
    :data-collapsible="state === 'collapsed' && collapsible !== 'none' ? collapsible : ''"
    :data-variant="variant"
  >
    <div
      :class="clsx(
        'celeste-sidebar-gap',
        `celeste-sidebar-gap-variant-${variant}`,
      )"
    />
    <div
      :class="clsx(
        'celeste-sidebar-container',
        `celeste-sidebar-container-variant-${variant}`,
        collapsible === 'none' && 'celeste-sidebar-container-collapsible-none',
        props.class,
      )"
      v-bind="$attrs"
    >
      <div data-sidebar="sidebar" class="celeste-sidebar-inner">
        <slot />
      </div>
    </div>
  </div>
</template>

<style lang="css">
.celeste-sidebar-static {
  display: flex;
  position: sticky;
  top: 0;
  flex-direction: column;
  gap: var(--spacing-8);
  width: var(--sidebar-width);
  height: 100svh;
  padding: var(--spacing-8);
  overflow-y: auto;
  background-color: var(--sidebar-background);
  color: var(--sidebar-foreground);
}

.celeste-drawer-content.celeste-sidebar-mobile[data-sidebar][data-mobile] {
  width: var(--sidebar-width);
  max-width: 100%;
  border-color: var(--sidebar-border);
  background-color: var(--sidebar-background);
  color: var(--sidebar-foreground);
}

.celeste-drawer-overlay[data-state]:has(+ .celeste-sidebar-mobile) {
  background-color: var(--sidebar-overlay);
  backdrop-filter: none;
}

.celeste-sidebar-mobile-content {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
}

.celeste-sidebar-desktop {
  display: none;
}

@media (width >= 768px) {
  .celeste-sidebar-desktop {
    display: block;
  }
}

.celeste-sidebar-gap {
  position: relative;
  width: var(--sidebar-width);
  height: 100svh;
  transition: width var(--animation-fast) linear;
  background-color: transparent;
}

.celeste-sidebar-desktop[data-collapsible='offcanvas'] .celeste-sidebar-gap {
  width: 0;
}

.celeste-sidebar-desktop[data-collapsible='icon'] .celeste-sidebar-gap-variant-floating,
.celeste-sidebar-desktop[data-collapsible='icon'] .celeste-sidebar-gap-variant-inset {
  width: calc(var(--sidebar-width-icon) + 18px);
}

.celeste-sidebar-desktop[data-collapsible='icon'] .celeste-sidebar-gap-variant-sidebar {
  width: var(--sidebar-width-icon);
}

.celeste-sidebar-container {
  display: none;
  position: fixed;
  inset-block: 0;
  z-index: 10;
  width: var(--sidebar-width);
  height: 100svh;
  transition:
    inset-inline-start var(--animation-fast) linear,
    inset-inline-end var(--animation-fast) linear,
    width var(--animation-fast) linear;
}

@media (width >= 768px) {
  .celeste-sidebar-container {
    display: flex;
  }
}

.celeste-sidebar-desktop .celeste-sidebar-container-variant-sidebar {
  border-inline-end: 1px solid var(--sidebar-border);
}

.celeste-sidebar-desktop[data-collapsible='offcanvas'] .celeste-sidebar-container-side-start {
  inset-inline-start: calc(var(--sidebar-width) * -1);
}

.celeste-sidebar-desktop[data-collapsible='offcanvas'] .celeste-sidebar-container-side-end {
  inset-inline-end: calc(var(--sidebar-width) * -1);
}

.celeste-sidebar-container-variant-floating,
.celeste-sidebar-container-variant-inset {
  padding: var(--spacing-8);
}

.celeste-sidebar-desktop[data-collapsible='icon'] .celeste-sidebar-container-variant-floating,
.celeste-sidebar-desktop[data-collapsible='icon'] .celeste-sidebar-container-variant-inset {
  width: calc(var(--sidebar-width-icon) + 18px + 2px);
}

.celeste-sidebar-desktop[data-collapsible='icon'] .celeste-sidebar-container-variant-sidebar {
  width: var(--sidebar-width-icon);
}

.celeste-sidebar-inner {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background-color: var(--sidebar-background);
  color: var(--sidebar-foreground);
}

.celeste-sidebar-desktop[data-variant='floating'] .celeste-sidebar-inner {
  border: 1px solid var(--sidebar-border);
  border-radius: var(--radius-8);
  box-shadow: var(--shadow-regular-md);
}
</style>
