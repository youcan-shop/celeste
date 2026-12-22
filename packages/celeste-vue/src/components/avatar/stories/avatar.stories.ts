import type { Meta, StoryObj } from '@storybook/vue3-vite';
import AvatarGroup from '../avatar-group.vue';
import Avatar from '../avatar.vue';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  args: { name: 'Ada Lovelace', size: 40, color: 'gray' },
  argTypes: {
    size: { control: { type: 'select' }, options: [20, 24, 32, 40, 48, 56, 64, 72, 80] },
    color: { control: { type: 'select' }, options: ['gray', 'yellow', 'blue', 'sky', 'purple', 'red'] },
    status: { control: { type: 'select' }, options: [undefined, 'online', 'offline', 'busy', 'away'] },
  },
};

export default meta;

type Story = StoryObj<typeof Avatar>;

const photo = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#7d52f4"/><circle cx="40" cy="32" r="16" fill="#fff"/><ellipse cx="40" cy="78" rx="30" ry="24" fill="#fff"/></svg>')}`;

function render(template: string): Story['render'] {
  return args => ({
    components: { Avatar, AvatarGroup },
    setup: () => ({ args, photo, sizes: [80, 72, 64, 56, 48, 40, 32, 24, 20] }),
    template: `<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 16px">${template}</div>`,
  });
}

export const Default: Story = {
  render: render('<Avatar v-bind="args" />'),
};

export const Sizes: Story = {
  render: render(`
    <Avatar v-for="size in sizes" :key="size" :size="size" name="Ada Lovelace" color="blue" status="online" />
    <Avatar v-for="size in sizes" :key="size" :size="size" :src="photo" name="Ada Lovelace" status="busy" />
    <Avatar v-for="size in sizes" :key="size" :size="size" />
  `),
};

export const Colors: Story = {
  render: render(`
    <Avatar v-for="color in ['gray', 'yellow', 'blue', 'sky', 'purple', 'red']" :key="color" :color="color" name="Ada Lovelace" />
  `),
};

export const Fallback: Story = {
  render: render(`
    <Avatar src="/missing.png" name="Ada Lovelace" />
    <Avatar name="سعيد محمد" />
    <Avatar name="Ada" />
    <Avatar><i class="i-celeste-building-fill" /></Avatar>
  `),
};

export const Group: Story = {
  render: render(`
    <AvatarGroup v-for="size in sizes" :key="size" :size="size" :more="4">
      <Avatar :src="photo" name="Ada Lovelace" />
      <Avatar name="Grace Hopper" color="yellow" />
      <Avatar name="Alan Turing" color="sky" />
    </AvatarGroup>
  `),
};

export const CompactGroup: Story = {
  render: render(`
    <AvatarGroup v-for="size in [40, 32, 24]" :key="size" :size="size" :more="4" compact>
      <Avatar :src="photo" name="Ada Lovelace" />
      <Avatar name="Grace Hopper" color="yellow" />
      <Avatar name="Alan Turing" color="sky" />
    </AvatarGroup>
  `),
};
