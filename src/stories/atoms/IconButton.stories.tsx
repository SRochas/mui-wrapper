import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@components/atoms/IconButton';

const meta = {
  component: IconButton,
  tags: ['ai-generated'],
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: <DeleteIcon /> },
};

export const Disabled: Story = {
  args: { children: <DeleteIcon />, disabled: true },
};

export const WithAriaLabel: Story = {
  args: { children: <DeleteIcon />, 'aria-label': 'delete item' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'delete item' })).toBeVisible();
  },
};
