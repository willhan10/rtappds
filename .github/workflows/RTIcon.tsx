import styles from './RTIcon.module.css';

export type RTIconName =
  | 'add'
  | 'arrow-back'
  | 'arrow-forward'
  | 'checkmark'
  | 'checkmark-circle'
  | 'chevron-down'
  | 'chevron-up'
  | 'close'
  | 'filter'
  | 'more'
  | 'notification'
  | 'play'
  | 'search'
  | 'settings'
  | 'share'
  | 'star';

export interface RTIconProps {
  name: RTIconName;
  size?: number;
  className?: string;
}

export const RTIcon = ({ name, size = 20, className }: RTIconProps) => (
  <span
    className={[styles.icon, className].filter(Boolean).join(' ')}
    style={{
      width: size,
      height: size,
      ['--rt-icon-url' as string]: `url("/icons/rt/${name}.svg")`,
    }}
    aria-hidden="true"
  />
);
