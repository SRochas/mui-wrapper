import type { Meta, StoryObj } from '@storybook/react-vite';
import Paper from '@components/atoms/Paper';

const meta = {
  component: Paper,
  tags: ['ai-generated'],
} satisfies Meta<typeof Paper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Flat: Story = {
  args: { elevation: 0, children: 'Flat paper', sx: { padding: 2 } },
};

export const Elevated: Story = {
  args: { elevation: 3, children: 'Elevated paper', sx: { padding: 2 } },
};

export const Outlined: Story = {
  args: { variant: 'outlined', children: 'Outlined paper', sx: { padding: 2 } },
};
