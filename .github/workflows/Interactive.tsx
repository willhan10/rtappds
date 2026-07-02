import React from 'react';
import styles from './Interactive.module.css';
import { RTIcon as Icon } from './RTIcon';

export type ActionIconType =
  | 'Back'
  | 'Close'
  | 'Share'
  | '3 Dots'
  | 'Other'
  | 'Notification'
  | 'Trailer'
  | 'Search';

export type DropdownKind = 'Default' | 'w/Fill' | 'Heading';
export type DropdownState = 'Down' | 'Up' | 'Default';
export type FilterPillKind =
  | 'All Filters'
  | 'Active'
  | 'Default'
  | 'Fresh On'
  | 'Fresh Off'
  | 'Verified On'
  | 'Verified Off';

const actionIconFileMap: Record<ActionIconType, string> = {
  Back: 'back',
  Close: 'close',
  Share: 'share',
  '3 Dots': 'more',
  Other: 'settings',
  Notification: 'notification',
  Trailer: 'play-filled',
  Search: 'search',
};

const menuIconMap = {
  'In Theaters': { src: '/icons/rt-menu/fanclub-ticket.svg', className: styles.menuIconTicket },
  'TV Shows': { src: '/icons/rt-menu/tv-shows.svg', className: styles.menuIconSquare },
  'At Home': { src: '/icons/rt-menu/live-tv.svg', className: styles.menuIconSquare },
  'Coming Soon': { src: '/icons/rt-menu/clock.svg', className: styles.menuIconSquare },
} as const;

export interface ActionIconProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  type?: ActionIconType;
  state?: 'Default' | 'New value';
  alert?: boolean;
}

export const ActionIcon = ({
  type = 'Back',
  state = type === 'Notification' ? 'New value' : 'Default',
  alert = true,
  className,
  ...rest
}: ActionIconProps) => {
  const sizeClass =
    type === 'Search'
      ? styles.actionIconSearch
      : type === 'Trailer'
        ? styles.actionIconTrailer
        : styles.actionIcon;
  const iconSize = type === 'Back' ? 32 : type === 'Search' || type === 'Trailer' ? 16 : type === 'Close' ? 24 : 20;

  return (
    <button className={[sizeClass, className].filter(Boolean).join(' ')} type="button" {...rest}>
      <img
        className={styles.actionIconGlyph}
        src={`/icons/rt-action/${actionIconFileMap[type]}.svg`}
        alt=""
        style={{ width: iconSize, height: iconSize }}
      />
      {type === 'Notification' && state === 'New value' && alert && <span className={styles.alert} />}
    </button>
  );
};

export interface DropdownProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  property1?: DropdownKind;
  state?: DropdownState;
  label?: string;
}

export const Dropdown = ({
  property1 = 'Default',
  state = 'Down',
  label,
  className,
  ...rest
}: DropdownProps) => {
  const isHeading = property1 === 'Heading';
  const isFilled = property1 === 'w/Fill';
  const icon = state === 'Up' ? 'chevron-up' : 'chevron-down';

  return (
    <button
      className={[
        styles.dropdown,
        isFilled && styles.dropdownFilled,
        isHeading && styles.dropdownHeading,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      type="button"
      {...rest}
    >
      <span>{label ?? (isHeading ? 'TV Shows' : isFilled ? 'Private' : 'Sort By')}</span>
      {!isHeading || state !== 'Default' ? <Icon name={icon} size={16} /> : <Icon name="chevron-down" size={16} />}
    </button>
  );
};

export const DropdownMenu = ({
  items = ['In Theaters', 'TV Shows', 'At Home', 'Coming Soon'],
  selected = 'At Home',
}: {
  items?: string[];
  selected?: string;
}) => (
  <div className={styles.menu} role="menu">
    {items.map((item) => {
      const menuIcon = menuIconMap[item as keyof typeof menuIconMap];

      return (
        <button
          key={item}
          className={[styles.menuItem, item === selected && styles.menuItemSelected].filter(Boolean).join(' ')}
          type="button"
          role="menuitemradio"
          aria-checked={item === selected}
        >
          {menuIcon && <img className={menuIcon.className} src={menuIcon.src} alt="" />}
          <span>{item}</span>
        </button>
      );
    })}
  </div>
);

export const MultiSelectOption = ({
  selected = false,
  label = 'Action',
}: {
  selected?: boolean;
  label?: string;
}) => (
  <button className={[styles.multiSelect, selected && styles.multiSelectSelected].filter(Boolean).join(' ')} type="button">
    <span>{label}</span>
    {selected && <Icon name="checkmark-circle" size={16} />}
  </button>
);

export const Toggle = ({ checked = false }: { checked?: boolean }) => (
  <button className={styles.toggleButton} type="button" aria-pressed={checked}>
    <span className={[styles.toggle, checked && styles.toggleOn].filter(Boolean).join(' ')}>
      <span className={styles.toggleThumb} />
    </span>
  </button>
);

export const FilterPill = ({ property1 = 'Default' }: { property1?: FilterPillKind }) => {
  if (property1 === 'All Filters') {
    return (
      <button className={[styles.filterPill, styles.filterPillIcon].join(' ')} type="button" aria-label="All filters">
        <Icon name="filter" size={20} />
      </button>
    );
  }

  const active = ['Active', 'Fresh On', 'Verified On'].includes(property1);
  const label =
    property1 === 'Fresh On' || property1 === 'Fresh Off'
      ? 'Certified Fresh'
      : property1 === 'Verified On' || property1 === 'Verified Off'
        ? 'Verified Hot'
        : 'Genre';

  return (
    <button className={[styles.filterPill, active && styles.filterPillActive].filter(Boolean).join(' ')} type="button">
      {(property1 === 'Fresh On' || property1 === 'Fresh Off') && (
        <img className={styles.rtMark} src="/icons/rt/certified-fresh.svg" alt="" />
      )}
      {(property1 === 'Verified On' || property1 === 'Verified Off') && (
        <img className={styles.rtMark} src="/icons/rt/verified-hot.svg" alt="" />
      )}
      <span>{label}</span>
      {(property1 === 'Active' || property1 === 'Default') && <Icon name="chevron-down" size={16} />}
    </button>
  );
};

export const RadioControl = ({ selected = false }: { selected?: boolean }) => (
  <span className={[styles.radio, selected && styles.radioSelected].filter(Boolean).join(' ')} />
);

export const CheckboxControl = ({ state = 'unchecked' }: { state?: 'unchecked' | 'checked' | 'disabled' }) => (
  <span className={[styles.checkbox, state === 'checked' && styles.checkboxChecked, state === 'disabled' && styles.checkboxDisabled].filter(Boolean).join(' ')}>
    {state === 'checked' && <Icon name="checkmark" size={14} />}
  </span>
);

export const WatchlistIcon = ({ state = 1 }: { state?: 1 | 2 | 3 | 4 }) => (
  <button className={styles.watchlist} type="button" aria-label={`Watchlist state ${state}`}>
    <Icon name={state >= 3 ? 'checkmark' : state === 2 ? 'star' : 'add'} size={18} />
  </button>
);

export const ProfileImage = ({
  size = 'medium',
  verified = false,
  notification = false,
}: {
  size?: 'small' | 'medium' | 'large' | 'x-large' | 'xx-large' | '3xl';
  verified?: boolean;
  notification?: boolean;
}) => (
  <span className={[styles.profile, styles[`profile-${size}`]].join(' ')}>
    <span className={styles.profileInitial}>K</span>
    {verified && <span className={styles.verified}>✓</span>}
    {notification && <span className={styles.profileNotification} />}
  </span>
);
