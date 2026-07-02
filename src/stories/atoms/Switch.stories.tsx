import type { Meta, StoryObj } from '@storybook/react-vite';
import Switch from '@components/atoms/Switch';

const meta = {
  component: Switch,
  tags: ['ai-generated'],
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {
  args: { defaultChecked: false },
};

export const On: Story = {
  args: { defaultChecked: true },
};
