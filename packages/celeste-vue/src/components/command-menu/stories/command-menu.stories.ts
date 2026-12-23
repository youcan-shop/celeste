import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { watchDebounced } from '@vueuse/core';
import { ref, watch } from 'vue';
import Button from '../../button/button.vue';
import CommandMenuGroup from '../command-menu-group.vue';
import CommandMenuItem from '../command-menu-item.vue';
import CommandMenu from '../command-menu.vue';

const meta: Meta<typeof CommandMenu> = {
  title: 'Components/CommandMenu',
  component: CommandMenu,
};

export default meta;

type Story = StoryObj<typeof CommandMenu>;

const components = { Button, CommandMenu, CommandMenuGroup, CommandMenuItem };

const footer = `
  <template #footer>
    <span><kbd>↑</kbd><kbd>↓</kbd>Move</span>
    <span><kbd>↵</kbd>Open</span>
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

export const ServerSearch: Story = {
  args: { title: 'Search files', placeholder: 'file.liquid', emptyLabel: 'No files found', ignoreFilter: true },
  render: args => ({
    components,
    setup() {
      const search = ref('');
      const results = ref(files);
      const loading = ref(false);

      watch(search, () => loading.value = true);

      watchDebounced(search, (value) => {
        results.value = files.filter(file => file.name.includes(value));
        loading.value = false;
      }, { debounce: 600 });

      return { args, search, results, loading, open: ref(false) };
    },
    template: `
      <Button @click="open = true">Search files</Button>
      <CommandMenu v-bind="args" v-model:open="open" v-model:search="search" :loading="loading">
        <CommandMenuGroup>
          <CommandMenuItem v-for="file in results" :key="file.type + file.name" icon="i-celeste-file-line" :label="file.name">
            <template #suffix>/{{ file.type }}</template>
          </CommandMenuItem>
        </CommandMenuGroup>
        ${footer}
      </CommandMenu>
    `,
  }),
};
