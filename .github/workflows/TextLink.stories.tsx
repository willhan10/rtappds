import type { Meta, StoryObj } from '@storybook/react';
import { TextLink, type TextLinkAlignment, type TextLinkType } from './TextLink';
import styles from './TextLink.module.css';

const alignments: TextLinkAlignment[] = ['Left', 'Center', 'Right'];
const types: TextLinkType[] = ['Default', 'Left Icon', 'Right Icon', 'Disabled'];

const meta: Meta<typeof TextLink> = {
  title: 'Kumato/Buttons Interactive/Text Link',
  component: TextLink,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Text Link component from the Kumato Design System, sourced from Figma node 11809:217039.',
      },
    },
  },
  argTypes: {
    alignment: {
      control: 'radio',
      options: alignments,
      description: 'Figma variant: alignment',
    },
    type: {
      control: 'select',
      options: types,
      description: 'Figma variant: type',
    },
    text: {
      control: 'text',
      description: 'Figma text property',
    },
  },
  args: {
    alignment: 'Left',
    type: 'Default',
    text: 'Text',
  },
};

export default meta;
type Story = StoryObj<typeof TextLink>;

export const Default: Story = {
  args: { type: 'Default' },
};

export const LeftIcon: Story = {
  args: { type: 'Left Icon' },
};

export const RightIcon: Story = {
  args: { type: 'Right Icon' },
};

export const Disabled: Story = {
  args: { type: 'Disabled', alignment: 'Right' },
};

export const AllVariants: Story = {
  render: () => (
    <div className={styles.specimen}>
      <div />
      {alignments.map((alignment) => (
        <div key={alignment} className={styles.specimenLabel}>
          {alignment}
        </div>
      ))}

      {types.map((type) => (
        <>
          <div key={`${type}-label`} className={styles.specimenLabel}>
            {type === 'Default' ? 'No Icon' : type}
          </div>
          {alignments.map((alignment) => (
            <div
              key={`${type}-${alignment}`}
              className={styles.cell}
              style={{ justifyContent: alignment.toLowerCase() }}
            >
              <TextLink type={type} alignment={alignment} text="Text" />
            </div>
          ))}
        </>
      ))}
    </div>
  ),
  parameters: {
    controls: { disable: true },
  },
};
