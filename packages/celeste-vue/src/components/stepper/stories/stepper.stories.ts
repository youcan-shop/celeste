import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { ref } from 'vue';
import StepperItem from '../stepper-item.vue';
import Stepper from '../stepper.vue';

const meta: Meta<typeof Stepper> = {
  title: 'Components/Stepper',
  component: Stepper,
};

export default meta;

type Story = StoryObj<typeof Stepper>;

const render: Story['render'] = args => ({
  components: { Stepper, StepperItem },
  setup: () => ({ args, step: ref(2), titles: ['Details', 'Address', 'Payment', 'Summary'] }),
  template: `
    <Stepper v-bind="args" v-model="step" aria-label="Checkout" :style="args.orientation === 'vertical' && args.variant !== 'dot' ? 'width: 260px' : undefined">
      <StepperItem v-for="(title, index) in titles" :key="title" :step="index + 1" :title />
    </Stepper>
  `,
});

export const Default: Story = { render };

export const Vertical: Story = { args: { orientation: 'vertical' }, render };

export const Dots: Story = { args: { variant: 'dot', linear: false }, render };

export const Disabled: Story = {
  render: () => ({
    components: { Stepper, StepperItem },
    template: `
      <Stepper :default-value="2" aria-label="Checkout">
        <StepperItem :step="1" title="Details" />
        <StepperItem :step="2" title="Address" />
        <StepperItem :step="3" title="Payment" disabled />
      </Stepper>
    `,
  }),
};
