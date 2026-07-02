import type { Meta, StoryObj } from '@storybook/react-vite';
import reactLogo from '../../assets/react.svg';
import Avatar from '@components/atoms/Avatar';

const meta = {
  component: Avatar,
  tags: ['ai-generated'],
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {
  args: { children: 'SR' },
};

export const Image: Story = {
  args: { src: reactLogo, alt: 'React logo' },
};
