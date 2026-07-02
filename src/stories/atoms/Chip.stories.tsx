import type { Meta, StoryObj } from '@storybook/react-vite';
import Chip from '@components/atoms/Chip';

const meta = {
  component: Chip,
  tags: ['ai-generated'],
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {
  args: { label: 'Filled' },
};

export const Outlined: Story = {
  args: { label: 'Outlined', variant: 'outlined' },
};

export const Deletable: Story = {
  args: { label: 'Removable', onDelete: () => {} },
};
