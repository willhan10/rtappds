import type { Meta, StoryObj } from '@storybook/react';
import { Button, type ButtonSize, type ButtonType } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Kumato/Buttons Interactive/CTA',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'text', 'default'],
      description: "Figma variant: type. 'default' only pairs with state='disabled'.",
    },
    size: {
      control: 'radio',
      options: ['small', 'large'],
      description: 'Figma variant: size',
    },
    state: {
      control: 'radio',
      options: ['default', 'disabled'],
      description: 'Figma variant: state',
    },
    iconLeft: {
      control: 'boolean',
      description: 'Figma variant: icon left',
    },
    iconRight: {
      control: 'boolean',
      description: 'Figma variant: icon right',
    },
    label: {
      control: 'text',
      description: 'Figma variant: label',
    },
  },
  args: {
    type: 'primary',
    size: 'small',
    state: 'default',
    iconLeft: false,
    iconRight: false,
    label: 'Submit',
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// ---------------------------------------------------------------------------
// One story per `type` variant
// ---------------------------------------------------------------------------

export const Primary: Story = {
  args: { type: 'primary' },
};

export const Secondary: Story = {
  args: { type: 'secondary' },
};

export const Tertiary: Story = {
  args: { type: 'tertiary' },
};

export const Text: Story = {
  args: { type: 'text' },
};

// Figma's "type=default" only appears paired with state="disabled" in the
// source component — it's the generic disabled button treatment.
export const Default: Story = {
  args: { type: 'default', state: 'disabled' },
};

// ---------------------------------------------------------------------------
// Boolean state stories
// ---------------------------------------------------------------------------

export const Disabled: Story = {
  args: { type: 'primary', state: 'disabled' },
};

export const WithIconLeft: Story = {
  args: { type: 'primary', iconLeft: true },
};

export const WithIconRight: Story = {
  args: { type: 'primary', iconRight: true },
};

export const WithBothIcons: Story = {
  args: { type: 'secondary', iconLeft: true, iconRight: true },
};

// ---------------------------------------------------------------------------
// Combined grid of every type x size combination
// ---------------------------------------------------------------------------

export const AllVariants: Story = {
  render: () => {
    const types: ButtonType[] = ['primary', 'secondary', 'tertiary', 'text', 'default'];
    const sizes: ButtonSize[] = ['small', 'large'];

    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${sizes.length}, max-content)`,
          gap: '24px',
          padding: '24px',
          background: '#141414',
        }}
      >
        {types.map((type) =>
          sizes.map((size) => (
            <Button
              key={`${type}-${size}`}
              type={type}
              size={size}
              state={type === 'default' ? 'disabled' : 'default'}
              label={`${type} / ${size}`}
            />
          ))
        )}
      </div>
    );
  },
  parameters: {
    controls: { disable: true },
  },
};
