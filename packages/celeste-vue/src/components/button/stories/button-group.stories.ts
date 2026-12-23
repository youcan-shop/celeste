import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/dropdown-menu';
import { Tooltip } from '@/components/tooltip';
import ButtonGroup from '../button-group.vue';
import Button from '../button.vue';

const meta: Meta<typeof ButtonGroup> = {
  title: 'Components/Button Group',
  component: ButtonGroup,
};

export default meta;

type Story = StoryObj<typeof ButtonGroup>;

export const Default: Story = {
  render: () => ({
    components: { ButtonGroup, Button },
    template: `
      <ButtonGroup aria-label="Order">
        <Button intent="neutral" variant="stroke">Edit</Button>
        <Button intent="neutral" variant="stroke">Duplicate</Button>
        <Button intent="neutral" variant="stroke">Archive</Button>
      </ButtonGroup>
    `,
  }),
};

export const Icons: Story = {
  render: () => ({
    components: { ButtonGroup, Button, Tooltip },
    template: `
      <ButtonGroup aria-label="Flip">
        <Tooltip title="Flip horizontally">
          <Button intent="neutral" variant="lighter" aria-label="Flip horizontally">
            <i class="i-celeste-flip-horizontal-line" />
          </Button>
        </Tooltip>
        <Tooltip title="Flip vertically">
          <Button intent="neutral" variant="lighter" aria-label="Flip vertically">
            <i class="i-celeste-flip-vertical-line" />
          </Button>
        </Tooltip>
      </ButtonGroup>
    `,
  }),
};

export const SplitButton: Story = {
  render: () => ({
    components: { ButtonGroup, Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger },
    template: `
      <ButtonGroup aria-label="Publish">
        <Button>Publish</Button>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button aria-label="More publish options">
              <i class="i-celeste-arrow-down-s-line" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Schedule</DropdownMenuItem>
            <DropdownMenuItem>Save as draft</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { ButtonGroup, Button },
    template: `
      <div style="display: grid; grid-template-columns: repeat(4, max-content); gap: 16px;">
        <template v-for="intent in ['neutral', 'primary', 'error']" :key="intent">
          <ButtonGroup v-for="variant in ['stroke', 'fill', 'lighter', 'ghost']" :key="variant" :aria-label="intent + ' ' + variant">
            <Button :intent :variant>One</Button>
            <Button :intent :variant>Two</Button>
            <Button :intent :variant disabled>Three</Button>
          </ButtonGroup>
        </template>
        <ButtonGroup v-for="size in ['xxs', 'xs', 'sm', 'md']" :key="size" :aria-label="size">
          <Button intent="neutral" variant="stroke" :size>One</Button>
          <Button intent="neutral" variant="stroke" :size>Two</Button>
        </ButtonGroup>
      </div>
    `,
  }),
};
