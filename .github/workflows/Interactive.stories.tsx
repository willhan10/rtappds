import type { Meta, StoryObj } from '@storybook/react';
import {
  ActionIcon,
  Dropdown,
  DropdownMenu,
  FilterPill,
  MultiSelectOption,
  Toggle,
  type ActionIconType,
  type DropdownKind,
  type FilterPillKind,
} from './Interactive';
import styles from './Interactive.module.css';

const meta: Meta = {
  title: 'Kumato/Buttons Interactive/Overview',
  parameters: {
    docs: {
      description: {
        component:
          'Interactive component families from the Kumato Buttons section: action icons, dropdowns, dropdown menus, multi-select options, filter pills, and toggles.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const actionIconTypes: ActionIconType[] = [
  'Back',
  'Close',
  'Share',
  '3 Dots',
  'Other',
  'Notification',
  'Trailer',
  'Search',
];

const dropdownKinds: DropdownKind[] = ['Default', 'w/Fill', 'Heading'];
const filterPills: FilterPillKind[] = [
  'All Filters',
  'Active',
  'Default',
  'Fresh On',
  'Fresh Off',
  'Verified On',
  'Verified Off',
];

export const AllInteractive: Story = {
  render: () => (
    <div className={styles.grid}>
      <span className={styles.label}>Action Icons</span>
      <div className={styles.surface}>
        {actionIconTypes.map((type) => (
          <ActionIcon key={type} type={type} aria-label={type} />
        ))}
      </div>

      <span className={styles.label}>Dropdowns</span>
      <div className={styles.surface}>
        {dropdownKinds.map((property1) => (
          <Dropdown key={property1} property1={property1} state={property1 === 'Heading' ? 'Default' : 'Down'} />
        ))}
        <Dropdown property1="Default" state="Up" />
        <Dropdown property1="w/Fill" state="Up" />
      </div>

      <span className={styles.label}>Dropdown Menu</span>
      <div className={styles.surface}>
        <DropdownMenu />
      </div>

      <span className={styles.label}>Multi-Selections</span>
      <div className={styles.surface}>
        <MultiSelectOption selected />
        <MultiSelectOption />
      </div>

      <span className={styles.label}>Filter Pills</span>
      <div className={styles.surface}>
        {filterPills.map((property1) => (
          <FilterPill key={property1} property1={property1} />
        ))}
      </div>

      <span className={styles.label}>Toggles</span>
      <div className={styles.surface}>
        <Toggle />
        <Toggle checked />
      </div>

    </div>
  ),
};

export const ActionIcons: Story = {
  render: () => (
    <div className={styles.surface}>
      {actionIconTypes.map((type) => (
        <ActionIcon key={type} type={type} aria-label={type} />
      ))}
    </div>
  ),
};

export const Dropdowns: Story = {
  render: () => (
    <div className={styles.surface}>
      {dropdownKinds.map((property1) => (
        <Dropdown key={property1} property1={property1} state={property1 === 'Heading' ? 'Default' : 'Down'} />
      ))}
      <Dropdown property1="Default" state="Up" />
      <Dropdown property1="w/Fill" state="Up" />
    </div>
  ),
};

export const DropdownMenus: Story = {
  render: () => (
    <div className={styles.surface}>
      <DropdownMenu />
    </div>
  ),
};

export const MultiSelections: Story = {
  render: () => (
    <div className={styles.surface}>
      <MultiSelectOption selected />
      <MultiSelectOption />
    </div>
  ),
};

export const FilterPills: Story = {
  render: () => (
    <div className={styles.surface}>
      {filterPills.map((property1) => (
        <FilterPill key={property1} property1={property1} />
      ))}
    </div>
  ),
};

export const Toggles: Story = {
  render: () => (
    <div className={styles.surface}>
      <Toggle />
      <Toggle checked />
    </div>
  ),
};
