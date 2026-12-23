import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { ref } from 'vue';
import LinkButton from '../../button/link-button.vue';
import Banner from '../banner.vue';

const meta: Meta<typeof Banner> = {
  title: 'Components/Banner',
  component: Banner,
  argTypes: {
    variant: { control: { type: 'select' }, options: ['fill', 'light', 'lighter', 'stroke'] },
    state: { control: { type: 'select' }, options: ['information', 'success', 'warning', 'error', 'feature'] },
  },
};

export default meta;

type Story = StoryObj<typeof Banner>;

const slots = `
  <template #title>Your domain expires soon</template>
  <template #description>Renew it to keep your store online.</template>
  <template #primary><LinkButton href="#" underline>Renew</LinkButton></template>
`;

export const Default: Story = {
  args: { state: 'warning', dismissable: true },
  render: args => ({
    components: { Banner, LinkButton },
    setup: () => ({ args, open: ref(true) }),
    template: `<Banner v-if="open" v-bind="args" @dismiss="open = false">${slots}</Banner>`,
  }),
};

export const TitleOnly: Story = {
  args: { variant: 'lighter' },
  render: args => ({
    components: { Banner },
    setup: () => ({ args }),
    template: '<Banner v-bind="args"><template #title>This is a development store</template></Banner>',
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { Banner, LinkButton },
    setup: () => ({
      variants: ['fill', 'light', 'lighter', 'stroke'],
      states: ['information', 'success', 'warning', 'error', 'feature'],
    }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 8px">
        <template v-for="variant in variants" :key="variant">
          <Banner v-for="state in states" :key="state" :variant="variant" :state="state" dismissable>${slots}</Banner>
        </template>
      </div>
    `,
  }),
};
