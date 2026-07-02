import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import Button from '@components/atoms/Button';

const meta = {
  component: Button,
  tags: ['ai-generated'],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Contained: Story = {
  args: { variant: 'contained', children: 'Submit' },
};

export const Outlined: Story = {
  args: { variant: 'outlined', children: 'Cancel' },
};

export const Disabled: Story = {
  args: { variant: 'contained', disabled: true, children: 'Submit' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Submit' })).toBeDisabled();
  },
};

// Proves the shared preview actually renders MUI's real styles, not just markup.
export const CssCheck: Story = {
  args: { variant: 'contained', children: 'Submit' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Submit' });
    // MUI's default theme primary.main is #1976d2 for a contained button.
    await expect(getComputedStyle(button).backgroundColor).toBe('rgb(25, 118, 210)');
  },
};
