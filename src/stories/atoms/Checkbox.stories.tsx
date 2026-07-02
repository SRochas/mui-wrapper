import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import Checkbox from '@components/atoms/Checkbox';

const meta = {
  component: Checkbox,
  tags: ['ai-generated'],
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {
  args: { defaultChecked: false },
};

export const CheckedByDefault: Story = {
  args: { defaultChecked: true },
};

export const Toggle: Story = {
  args: { defaultChecked: false },
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox');
    await expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
  },
};
