import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { ref } from 'vue';
import Slider from '../slider.vue';

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
};

export default meta;

type Story = StoryObj<typeof Slider>;

export const Default: Story = {
  args: {
    max: 100,
    step: 1,
  },

  render: args => ({
    components: { Slider },
    setup() {
      const value = ref([50]);
      return { args, value };
    },
    template: `
      <Slider v-model="value" v-bind="args" />
    `,
  }),
};

export const Range: Story = {
  render: () => ({
    components: { Slider },
    setup: () => ({ value: ref([20, 70]) }),
    template: `<Slider v-model="value" />`,
  }),
};

export const Disabled: Story = {
  render: () => ({
    components: { Slider },
    template: `<Slider :model-value="[50]" disabled />`,
  }),
};
