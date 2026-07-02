import React from 'react';
import styles from './Button.module.css';
import { RTIcon } from './RTIcon';

/**
 * Prop names match the Figma "CTA" component's variant properties exactly:
 * type, size, state, iconLeft, iconRight, label.
 * Source: Kumato Design System, node 7071:37396
 * https://www.figma.com/design/YCCDSfcFb4PrNECj5S26qK/Kumato-Design-System?node-id=7071-37396
 */

export type ButtonType = 'primary' | 'secondary' | 'tertiary' | 'text' | 'default';
export type ButtonSize = 'small' | 'large';
export type ButtonState = 'default' | 'disabled';

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** Figma variant: type */
  type?: ButtonType;
  /** Figma variant: size */
  size?: ButtonSize;
  /** Figma variant: state. 'disabled' maps to the native disabled attribute. */
  state?: ButtonState;
  /** Figma variant: icon left */
  iconLeft?: boolean;
  /** Figma variant: icon right */
  iconRight?: boolean;
  /** Figma variant: label */
  label?: string;
  /** Optional custom icon content (defaults to an empty 16x16 placeholder box) */
  iconLeftSlot?: React.ReactNode;
  iconRightSlot?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      type = 'primary',
      size = 'small',
      state = 'default',
      iconLeft = false,
      iconRight = false,
      label = 'Submit',
      iconLeftSlot,
      iconRightSlot,
      className,
      disabled,
      ...rest
    },
    ref
  ) => {
    const isDisabled = state === 'disabled' || disabled;

    const classNames = [
      styles.button,
      styles[`type-${type}`],
      styles[`size-${size}`],
      isDisabled && styles['is-disabled'],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        ref={ref}
        type="button"
        className={classNames}
        disabled={isDisabled}
        data-figma-type={type}
        data-figma-size={size}
        data-figma-state={state}
        {...rest}
      >
        {iconLeft && (
          iconLeftSlot ?? <RTIcon name="play" size={16} className={styles.icon} />
        )}
        <span className={styles.label}>{label}</span>
        {iconRight && (
          iconRightSlot ?? <RTIcon name="arrow-forward" size={16} className={styles.icon} />
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
