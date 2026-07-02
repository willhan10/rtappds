import type { Meta, StoryObj } from '@storybook/react';

const semanticTokens = [
  ['Foreground/Primary', '--rt-foreground-primary'],
  ['Foreground/Secondary', '--rt-foreground-secondary'],
  ['Foreground/Tertiary', '--rt-foreground-tertiary'],
  ['Foreground/Interactive/Default', '--rt-foreground-interactive-default'],
  ['Background/Primary', '--rt-background-primary'],
  ['Background/Secondary', '--rt-background-secondary'],
  ['Background/Tertiary', '--rt-background-tertiary'],
  ['Background/Inverted', '--rt-background-inverted'],
  ['Background/Button/Primary/Default', '--rt-background-button-primary-default'],
  ['Background/Button/Tertiary/Default', '--rt-background-button-tertiary-default'],
  ['Borders/Button', '--rt-borders-button'],
  ['Borders/Image', '--rt-borders-image'],
];

const meta: Meta = {
  title: 'Kumato/Foundations/Colors',
  parameters: {
    docs: {
      description: {
        component:
          'Semantic color tokens imported from the RT Brand Foundations variables export. App mode is the default; Web mode can be previewed with the Web story.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const TokenGrid = ({ mode }: { mode: 'app' | 'web' }) => (
  <div
    data-rt-mode={mode}
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: 16,
      padding: 24,
      background: 'var(--rt-background-primary)',
      color: 'var(--rt-foreground-primary)',
      fontFamily: 'var(--rt-font-family-label)',
    }}
  >
    {semanticTokens.map(([label, token]) => (
      <div
        key={token}
        style={{
          display: 'grid',
          gap: 10,
          padding: 14,
          border: '1px solid var(--rt-foreground-line)',
          borderRadius: 8,
          background: 'var(--rt-background-secondary)',
        }}
      >
        <div
          style={{
            height: 44,
            borderRadius: 6,
            border: '1px solid var(--rt-borders-image)',
            background: `var(${token})`,
          }}
        />
        <div style={{ fontSize: 13, lineHeight: '18px' }}>{label}</div>
        <code style={{ color: 'var(--rt-foreground-secondary)', fontSize: 12 }}>{token}</code>
      </div>
    ))}
  </div>
);

export const AppMode: Story = {
  render: () => <TokenGrid mode="app" />,
};

export const WebMode: Story = {
  render: () => <TokenGrid mode="web" />,
};
