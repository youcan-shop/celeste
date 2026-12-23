import type { Meta, StoryObj } from '@storybook/vue3-vite';
import type { CommandMenuProps } from '../command-menu.vue';
import { ref } from 'vue';
import Button from '../../button/button.vue';
import Kbd from '../../kbd/kbd.vue';
import CommandMenuGroup from '../command-menu-group.vue';
import CommandMenuItem from '../command-menu-item.vue';
import CommandMenu from '../command-menu.vue';

type CommandMenuArgs = CommandMenuProps<unknown>;

const meta: Meta<CommandMenuArgs> = {
  title: 'Components/CommandMenu',
  component: CommandMenu as unknown as Meta<CommandMenuArgs>['component'],
};

export default meta;

type Story = StoryObj<CommandMenuArgs>;

const components = { Button, CommandMenu, CommandMenuGroup, CommandMenuItem, Kbd };

const footer = `
  <template #footer>
    <span><Kbd>↑</Kbd><Kbd>↓</Kbd>Move</span>
    <span><Kbd>↵</Kbd>Open</span>
  </template>
`;

export const Default: Story = {
  args: { title: 'Search', placeholder: 'Search pages and actions', emptyLabel: 'No results' },
  render: args => ({
    components,
    setup: () => ({ args, open: ref(false), last: ref('') }),
    template: `
      <Button @click="open = true">Search</Button>
      <p>{{ last }}</p>
      <CommandMenu v-bind="args" v-model:open="open">
        <CommandMenuGroup heading="Pages">
          <CommandMenuItem as="a" href="#orders" icon="i-celeste-shopping-bag-line" label="Orders" @select="last = 'Orders'" />
          <CommandMenuItem as="a" href="#products" icon="i-celeste-price-tag-3-line" label="Products" @select="last = 'Products'" />
          <CommandMenuItem as="a" href="#customers" icon="i-celeste-user-line" label="Customers" @select="last = 'Customers'" />
        </CommandMenuGroup>
        <CommandMenuGroup heading="Actions">
          <CommandMenuItem icon="i-celeste-add-line" label="Add a product" @select="last = 'Add a product'" />
          <CommandMenuItem icon="i-celeste-download-line" label="Export orders" disabled />
          <CommandMenuItem icon="i-celeste-logout-box-line" label="Log out" @select="last = 'Log out'" />
        </CommandMenuGroup>
        ${footer}
      </CommandMenu>
    `,
  }),
};

const files = ['layouts', 'sections', 'snippets', 'templates'].flatMap(type =>
  Array.from({ length: 10 }, (_, index) => ({ type, name: `file-${index + 1}.liquid` })),
);

async function searchFiles(search: string): Promise<typeof files> {
  await new Promise(resolve => setTimeout(resolve, 400));

  if (search === 'error')
    throw new Error('Search failed');

  return files.filter(file => file.name.includes(search));
}

export const ServerSearch: Story = {
  args: { title: 'Search files', placeholder: 'file.liquid', emptyLabel: 'No files found', errorLabel: 'Files could not be loaded', fetch: searchFiles },
  render: args => ({
    components,
    setup: () => ({ args, open: ref(false) }),
    template: `
      <Button @click="open = true">Search files</Button>
      <CommandMenu v-bind="args" v-model:open="open">
        <template #default="{ results }">
          <CommandMenuGroup>
            <CommandMenuItem v-for="file in results" :key="file.type + file.name" icon="i-celeste-file-line" :label="file.name">
              <template #suffix>/{{ file.type }}</template>
            </CommandMenuItem>
          </CommandMenuGroup>
        </template>
        ${footer}
      </CommandMenu>
    `,
  }),
};
