import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { ref } from 'vue';
import LinkButton from '../../button/link-button.vue';
import Alert from '../alert.vue';

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
};

export default meta;

type Story = StoryObj<typeof Alert>;

export const Default: Story = {
  args: {
    dismissable: true,
    size: 'lg',
    state: 'success',
    variant: 'stroke',
  },

  render: args => ({
    components: { Alert, LinkButton },
    setup() {
      return { args };
    },
    template: `
      <Alert v-bind="args">
        <template #title>Payment received</template>
        <template #description>You have received a new payment from your-mom@gmail.com, don't spend it all in one place.</template>
        <template #primary>
          <LinkButton :underline="true" type="black" size="md">View transaction</LinkButton>
        </template>
        <template #secondary>
          <LinkButton type="gray" size="md">Ignore</LinkButton>
        </template>
      </Alert>
    `,
  }),
};

export const Information: Story = {
  args: {
    size: 'sm',
    state: 'information',
    variant: 'fill',
  },

  render: args => ({
    components: { Alert, LinkButton },
    setup() {
      return { args };
    },
    template: `
      <Alert v-bind="args">
        <template #title>Information</template>
        <template #primary>
          <LinkButton type="white" size="md">Got it</LinkButton>
        </template>
      </Alert>
    `,
  }),
};

export const Error: Story = {
  args: {
    dismissable: true,
    size: 'lg',
    state: 'error',
    variant: 'lighter',
  },

  render: args => ({
    components: { Alert, LinkButton },
    setup() {
      return { args };
    },
    template: `
      <Alert v-bind="args">
        <template #title>Error occurred</template>
        <template #description>Something went wrong while processing your request. Please try again.</template>
        <template #primary>
          <LinkButton type="error" size="md">Retry</LinkButton>
        </template>
        <template #secondary>
          <LinkButton type="gray" size="md">Cancel</LinkButton>
        </template>
      </Alert>
    `,
  }),
};

const banner = `
  <template #title>Your domain expires soon</template>
  <template #description>Renew it to keep your store online.</template>
  <template #primary><LinkButton href="#" underline>Renew</LinkButton></template>
`;

export const Banner: Story = {
  args: { banner: true, dismissable: true, state: 'warning' },

  render: args => ({
    components: { Alert, LinkButton },
    setup: () => ({ args, open: ref(true) }),
    template: `<Alert v-if="open" v-bind="args" @dismiss="open = false">${banner}</Alert>`,
  }),
};

export const BannerVariants: Story = {
  render: () => ({
    components: { Alert, LinkButton },
    setup: () => ({
      variants: ['fill', 'light', 'lighter', 'stroke'],
      states: ['information', 'success', 'warning', 'error', 'feature'],
    }),
    template: `
      <div style="display: flex; flex-direction: column; gap: 8px">
        <template v-for="variant in variants" :key="variant">
          <Alert v-for="state in states" :key="state" banner :variant="variant" :state="state" dismissable>${banner}</Alert>
        </template>
      </div>
    `,
  }),
};
