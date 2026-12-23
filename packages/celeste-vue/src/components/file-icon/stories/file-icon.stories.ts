import type { Meta, StoryObj } from '@storybook/vue3-vite';
import FileIcon from '../file-icon.vue';

const meta: Meta<typeof FileIcon> = {
  title: 'Components/File Icon',
  component: FileIcon,
};

export default meta;

type Story = StoryObj<typeof FileIcon>;

export const Default: Story = {
  args: { name: 'invoice.pdf' },
};

const names = ['invoice.pdf', 'contract.docx', 'orders.xlsx', 'pitch.ppt', 'photo.JPEG', 'demo.mp4', 'theme.zip', 'LICENSE'];

export const Types: Story = {
  render: () => ({
    components: { FileIcon },
    setup: () => ({ names }),
    template: `<div style="display: flex; gap: 16px"><FileIcon v-for="name in names" :key="name" :name /></div>`,
  }),
};

export const Small: Story = {
  render: () => ({
    components: { FileIcon },
    setup: () => ({ names }),
    template: `<div style="display: flex; gap: 16px"><FileIcon v-for="name in names" :key="name" :name size="sm" /></div>`,
  }),
};
