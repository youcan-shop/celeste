import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { ref } from 'vue';
import Rating from '../rating.vue';

const meta: Meta<typeof Rating> = {
  title: 'Components/Rating',
  component: Rating,
};

export default meta;

type Story = StoryObj<typeof Rating>;

export const Default: Story = {
  render: args => ({
    components: { Rating },
    setup: () => ({ args, value: ref(3) }),
    template: `<Rating v-bind="args" v-model="value" aria-label="Your rating" />`,
  }),
};

export const Readonly: Story = {
  render: () => ({
    components: { Rating },
    template: `
      <div style="display: grid; gap: 8px; justify-items: start;">
        <Rating v-for="value in [5, 4.3, 2.5, 0]" :key="value" :model-value="value" readonly />
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { Rating },
    template: `
      <div style="display: grid; gap: 8px; justify-items: start;">
        <Rating v-for="size in ['sm', 'md', 'lg']" :key="size" :size :model-value="3.5" readonly />
      </div>
    `,
  }),
};

export const Primary: Story = {
  render: () => ({
    components: { Rating },
    template: `<Rating :model-value="4.3" color="primary" readonly />`,
  }),
};

export const Disabled: Story = {
  render: () => ({
    components: { Rating },
    template: `<Rating :model-value="4" disabled aria-label="Your rating" />`,
  }),
};
