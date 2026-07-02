import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import Typography from '@components/atoms/Typography';

const meta = {
  component: Typography,
  tags: ['ai-generated'],
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Body: Story = {
  args: { variant: 'body1', children: 'The quick brown fox jumps over the lazy dog.' },
};

export const Caption: Story = {
  args: { variant: 'caption', children: 'Last updated 2 minutes ago' },
};

// variant="h1" should map to a real <h1>, proving the wrapper doesn't break MUI's semantic mapping.
export const Heading: Story = {
  args: { variant: 'h1', children: 'Page title' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Page title' })).toBeVisible();
  },
};
