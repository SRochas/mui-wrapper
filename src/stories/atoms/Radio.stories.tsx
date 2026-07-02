import type { Meta, StoryObj } from '@storybook/react-vite';
import Radio from '@components/atoms/Radio';

const meta = {
  component: Radio,
  tags: ['ai-generated'],
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {
  args: { defaultChecked: false },
};

export const Checked: Story = {
  args: { defaultChecked: true },
};
