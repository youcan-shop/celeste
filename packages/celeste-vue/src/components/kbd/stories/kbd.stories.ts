import type { Meta, StoryObj } from '@storybook/vue3-vite';
import Kbd from '../kbd.vue';

const meta: Meta<typeof Kbd> = {
  title: 'Components/Kbd',
  component: Kbd,
};

export default meta;

type Story = StoryObj<typeof Kbd>;

export const Default: Story = {
  render: () => ({
    components: { Kbd },
    template: `<Kbd>⌘K</Kbd>`,
  }),
};

export const Keys: Story = {
  render: () => ({
    components: { Kbd },
    template: `
      <div style="display: flex; gap: 4px;">
        <Kbd>⌘</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>K</Kbd>
        <Kbd>↵</Kbd>
      </div>
    `,
  }),
};
