import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import TextField from '@components/atoms/TextField';

const meta = {
  component: TextField,
  tags: ['ai-generated'],
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Name' },
};

export const Filled: Story = {
  args: { label: 'Name', variant: 'filled' },
};

export const Typing: Story = {
  args: { label: 'Name' },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Name');
    await userEvent.type(input, 'Ada Lovelace');
    await expect(input).toHaveValue('Ada Lovelace');
  },
};
