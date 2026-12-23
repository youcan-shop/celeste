<script setup lang="ts">
import type { AlertProps } from '../alert';
import { useDelegatedProps } from '@/composables/use-delegated-props';
import { Alert } from '../alert';
import LinkButton from '../button/link-button.vue';

export interface SonnerAlertProps extends /* @vue-ignore */ Partial<AlertProps> {
  title: string;
  description?: string;
  action?: { label: string; onClick: (event: MouseEvent) => void };
  onDismiss?: () => void;
}

const props = withDefaults(
  defineProps<SonnerAlertProps>(),
  {
    size: 'lg',
    variant: 'stroke',
    state: 'success',
    dismissable: true,
  },
);

const delegatedProps = useDelegatedProps(props, 'action');

function handleDismiss(): void {
  if (props.onDismiss) {
    props.onDismiss();
  }
}

function handleAction(event: MouseEvent): void {
  props.action?.onClick(event);

  if (!event.defaultPrevented) {
    handleDismiss();
  }
}
</script>

<template>
  <Alert
    v-bind="delegatedProps"
    class="sonner-alert"
    @dismiss="handleDismiss"
  >
    <template #title>
      {{ props.title }}
    </template>
    <template v-if="props.description" #description>
      {{ props.description }}
    </template>
    <template v-if="props.action" #primary>
      <LinkButton
        as="button"
        type="button"
        intent="black"
        size="md"
        underline
        @click="handleAction"
      >
        {{ props.action.label }}
      </LinkButton>
    </template>
  </Alert>
</template>

<style scoped>
.sonner-alert {
  width: min(360px, calc(100vw - 32px));
  min-width: 360px;
  max-width: 360px;
}

@media (width <= 600px) {
  .sonner-alert {
    width: 100%;
    min-width: calc(100vw - 32px);
    max-width: 100%;
  }
}
</style>
