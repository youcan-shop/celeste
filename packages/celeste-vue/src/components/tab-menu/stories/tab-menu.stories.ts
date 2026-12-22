import type { Meta, StoryObj } from '@storybook/vue3-vite';
import HintText from '../../hint-text/hint-text.vue';
import TabMenuContent from '../tab-menu-content.vue';
import TabMenuItem from '../tab-menu-item.vue';
import TabMenuList from '../tab-menu-list.vue';
import TabMenu from '../tab-menu.vue';

const meta: Meta<typeof TabMenu> = {
  title: 'Components/Tab Menu',
  component: TabMenu,
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
      description: 'The orientation of the tab menu',
    },
    defaultValue: {
      control: 'text',
      description: 'The default active tab',
    },
  },
  args: {
    orientation: 'horizontal',
    dir: 'ltr',
    defaultValue: 'tab1',
  },
};

export default meta;
type Story = StoryObj<typeof TabMenu>;

export const Default: Story = {
  render: args => ({
    components: { TabMenu, TabMenuList, TabMenuItem, TabMenuContent, HintText },
    setup() {
      return { args };
    },
    template: `
      <TabMenu v-bind="args" style="width: 600px; margin: 0 auto;">
        <TabMenuList>
          <TabMenuItem value="tab1">
            <template #prefix>
              <i class="i-celeste-user-line" />
            </template>
            Profile Settings
          </TabMenuItem>
          <TabMenuItem value="tab2">
            <template #prefix>
              <i class="i-celeste-contacts-book-line" />
            </template>
            Contact Information
          </TabMenuItem>
          <TabMenuItem value="tab3">
            <template #prefix>
              <i class="i-celeste-settings-line" />
            </template>
            Preferences
          </TabMenuItem>
        </TabMenuList>
        
        <TabMenuContent value="tab1">
          <div style="padding: 20px;">
            <HintText text="Profile Settings tab content" />
          </div>
        </TabMenuContent>
        <TabMenuContent value="tab2">
          <div style="padding: 20px;">
            <HintText text="Contact Information tab content" />
          </div>
        </TabMenuContent>
        <TabMenuContent value="tab3">
          <div style="padding: 20px;">
            <HintText text="Preferences tab content" />
          </div>
        </TabMenuContent>
      </TabMenu>
    `,
  }),
};

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
    defaultValue: 'dashboard',
  },
  render: args => ({
    components: { TabMenu, TabMenuList, TabMenuItem, TabMenuContent, HintText },
    setup() {
      return { args };
    },
    template: `
      <TabMenu v-bind="args" style="width: 500px; margin: 0 auto;">
        <TabMenuList>
          <TabMenuItem value="dashboard">
            <template #prefix>
              <i class="i-celeste-dashboard-line" />
            </template>
            Dashboard
          </TabMenuItem>
          <TabMenuItem value="analytics">
            <template #prefix>
              <i class="i-celeste-bar-chart-line" />
            </template>
            Analytics
          </TabMenuItem>
          <TabMenuItem value="reports">
            <template #prefix>
              <i class="i-celeste-file-chart-line" />
            </template>
            Reports
          </TabMenuItem>
        </TabMenuList>
        
        <TabMenuContent value="dashboard">
          <div style="padding: 24px; text-align: center;">
            <HintText text="Dashboard tab content" />
          </div>
        </TabMenuContent>
        <TabMenuContent value="analytics">
          <div style="padding: 24px; text-align: center;">
            <HintText text="Detailed tab content" />
          </div>
        </TabMenuContent>
        <TabMenuContent value="reports">
          <div style="padding: 24px; text-align: center;">
            <HintText text="Generated tab content" />
          </div>
        </TabMenuContent>
      </TabMenu>
    `,
  }),
};

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
    defaultValue: 'general',
  },
  render: args => ({
    components: { TabMenu, TabMenuList, TabMenuItem, TabMenuContent, HintText },
    setup() {
      return { args };
    },
    template: `
      <div style="display: flex; height: 300px; width: 600px; margin: 0 auto; border: 1px solid var(--color-stroke-soft-200); border-radius: 8px;">
        <TabMenu v-bind="args" style="flex: 1;">
          <TabMenuList style="width: 240px; border-inline-end: 1px solid var(--color-stroke-soft-200);">
            <TabMenuItem value="general">
              <template #prefix>
                <i class="i-celeste-settings-line" />
              </template>
              General
              <template #postfix>
                <i class="i-celeste-arrow-right-s-line" />
              </template>
            </TabMenuItem>
            <TabMenuItem value="security">
              <template #prefix>
                <i class="i-celeste-shield-line" />
              </template>
              Security
              <template #postfix>
                <i class="i-celeste-arrow-right-s-line" />
              </template>
            </TabMenuItem>
            <TabMenuItem value="notifications">
              <template #prefix>
                <i class="i-celeste-notification-line" />
              </template>
              Notifications
              <template #postfix>
                <i class="i-celeste-arrow-right-s-line" />
              </template>
            </TabMenuItem>
          </TabMenuList>
          
          <TabMenuContent value="general" style="flex: 1;">
            <div style="padding: 24px;">
              <HintText text="General settings tab contents" />
            </div>
          </TabMenuContent>
          <TabMenuContent value="security" style="flex: 1;">
            <div style="padding: 24px;">
              <HintText text="Security settings tab content" />
            </div>
          </TabMenuContent>
          <TabMenuContent value="notifications" style="flex: 1;">
            <div style="padding: 24px;">
              <HintText text="Notification preferences tab content" />
            </div>
          </TabMenuContent>
        </TabMenu>
      </div>
    `,
  }),
};

export const IconsOnly: Story = {
  args: {
    orientation: 'vertical',
    defaultValue: 'general',
  },
  render: args => ({
    components: { TabMenu, TabMenuList, TabMenuItem, TabMenuContent, HintText },
    setup() {
      return { args };
    },
    template: `
      <div style="display: flex; flex-direction:row; height: 300px; width: 600px; margin: 0 auto; border: 1px solid var(--color-stroke-soft-200); border-radius: 8px;">
        <TabMenu v-bind="args" style="flex: 1;">
          <TabMenuList style="width: fit-content; border-inline-end: 1px solid var(--color-stroke-soft-200);">
            <TabMenuItem value="general">
              <template #prefix>
                <i class="i-celeste-settings-line" />
              </template>
            </TabMenuItem>
            <TabMenuItem value="security">
              <template #prefix>
                <i class="i-celeste-shield-line" />
              </template>
            </TabMenuItem>
            <TabMenuItem value="notifications">
              <template #prefix>
                <i class="i-celeste-notification-line" />
              </template>
            </TabMenuItem>
          </TabMenuList>
          
          <TabMenuContent value="general" style="flex: 1;">
            <div style="padding: 24px;">
              <HintText text="General settings tab contents" />
            </div>
          </TabMenuContent>
          <TabMenuContent value="security" style="flex: 1;">
            <div style="padding: 24px;">
              <HintText text="Security settings tab content" />
            </div>
          </TabMenuContent>
          <TabMenuContent value="notifications" style="flex: 1;">
            <div style="padding: 24px;">
              <HintText text="Notification preferences tab content" />
            </div>
          </TabMenuContent>
        </TabMenu>
      </div>
    `,
  }),
};

export const FilledAndScrollable: Story = {
  args: {
    orientation: 'horizontal',
    defaultValue: 'orders',
  },
  render: args => ({
    components: { TabMenu, TabMenuList, TabMenuItem, TabMenuContent, HintText },
    setup() {
      return { args };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 32px; width: 480px; margin: 0 auto;">
        <TabMenu v-bind="args">
          <TabMenuList fill align="center">
            <TabMenuItem value="orders">Orders</TabMenuItem>
            <TabMenuItem value="products">Products</TabMenuItem>
            <TabMenuItem value="customers">Customers</TabMenuItem>
          </TabMenuList>
          <TabMenuContent value="orders"><div style="padding: 16px;"><HintText text="fill + align center" /></div></TabMenuContent>
          <TabMenuContent value="products"><div style="padding: 16px;"><HintText text="fill + align center" /></div></TabMenuContent>
          <TabMenuContent value="customers"><div style="padding: 16px;"><HintText text="fill + align center" /></div></TabMenuContent>
        </TabMenu>

        <TabMenu v-bind="args">
          <TabMenuList scrollable :bordered="false">
            <TabMenuItem value="orders">Orders</TabMenuItem>
            <TabMenuItem value="products">Products</TabMenuItem>
            <TabMenuItem value="customers">Customers</TabMenuItem>
            <TabMenuItem value="discounts">Discounts</TabMenuItem>
            <TabMenuItem value="analytics">Analytics</TabMenuItem>
            <TabMenuItem value="marketing">Marketing</TabMenuItem>
          </TabMenuList>
          <TabMenuContent value="orders"><div style="padding: 16px;"><HintText text="scrollable, no border" /></div></TabMenuContent>
        </TabMenu>
      </div>
    `,
  }),
};
