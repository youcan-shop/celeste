<script setup lang="ts">
import { nextTick, ref, watch } from 'vue';
import { TextInput } from '../text-input';

const props = defineProps<{ value: string }>();
const emit = defineEmits<{ commit: [value: string] }>();

const text = ref(props.value);

watch(() => props.value, (value) => {
  text.value = value;
});

async function commit() {
  if (text.value === props.value) {
    return;
  }

  emit('commit', text.value);
  await nextTick();
  text.value = props.value;
}
</script>

<template>
  <TextInput
    v-model="text"
    autocomplete="off"
    type="text"
    size="xs"
    @focusout="commit"
    @keydown.enter.prevent="commit"
  />
</template>
