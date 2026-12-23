import type { Meta, StoryObj } from '@storybook/vue3-vite';
import AccordionItem from '../accordion-item.vue';
import Accordion from '../accordion.vue';

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  argTypes: {
    type: { control: { type: 'select' }, options: ['single', 'multiple'] },
  },
};

export default meta;

type Story = StoryObj<typeof Accordion>;

function render(items: string): Story['render'] {
  return args => ({
    components: { Accordion, AccordionItem },
    setup: () => ({ args }),
    template: `<Accordion v-bind="args" style="max-width: 400px">${items}</Accordion>`,
  });
}

const items = `
  <AccordionItem value="shipping" title="How long does shipping take?">
    Orders are delivered in 2 to 5 business days.
  </AccordionItem>
  <AccordionItem value="returns" title="Can I return a product?">
    You can return a product within 14 days. <a href="#">Read the return policy</a>
  </AccordionItem>
  <AccordionItem value="payment" title="Which payment methods can I use?">
    You can pay by card or cash on delivery.
  </AccordionItem>
`;

export const Default: Story = {
  args: { defaultValue: 'shipping' },
  render: render(items),
};

export const Multiple: Story = {
  args: { type: 'multiple', defaultValue: ['shipping', 'payment'] },
  render: render(items),
};

export const AlwaysOpen: Story = {
  args: { collapsible: false, defaultValue: 'shipping' },
  render: render(items),
};

export const WithIcons: Story = {
  render: render(`
    <AccordionItem value="account" icon="i-celeste-user-line" title="How do I change my email address?">
      Open your account settings and select Email.
    </AccordionItem>
    <AccordionItem value="billing" icon="i-celeste-bank-card-line" title="A long title that is wrapped on more than one line when the accordion is narrow">
      Open Billing and select an invoice.
    </AccordionItem>
    <AccordionItem value="domains" icon="i-celeste-global-line" title="Domains" disabled>
      Connect a domain.
    </AccordionItem>
  `),
};

export const TitleSlot: Story = {
  args: { defaultValue: 'intro' },
  render: render(`
    <AccordionItem value="intro">
      <template #title>
        Introduction
        <div style="font: var(--paragraph-xs); color: var(--color-text-sub-600)">2/4 · 12 min</div>
      </template>
      Welcome to the course.
    </AccordionItem>
  `),
};
