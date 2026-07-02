import React from 'react';
import styles from './TextLink.module.css';
import { RTIcon } from './RTIcon';

/**
 * Prop names match the Figma "Text Link" component's variant properties.
 * Source: Kumato Design System, node 11809:217039
 * https://www.figma.com/design/YCCDSfcFb4PrNECj5S26qK/Kumato-Design-System?node-id=11809-217039
 */

export type TextLinkAlignment = 'Left' | 'Center' | 'Right';
export type TextLinkType = 'Default' | 'Right Icon' | 'Left Icon' | 'Disabled';

export interface TextLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'type'> {
  /** Figma variant: alignment */
  alignment?: TextLinkAlignment;
  /** Figma variant: type */
  type?: TextLinkType;
  /** Figma text property */
  text?: string;
  leftIconSlot?: React.ReactNode;
  rightIconSlot?: React.ReactNode;
}

export const TextLink = React.forwardRef<HTMLAnchorElement, TextLinkProps>(
  (
    {
      alignment = 'Left',
      type = 'Default',
      text = 'Text',
      leftIconSlot,
      rightIconSlot,
      className,
      href,
      onClick,
      ...rest
    },
    ref
  ) => {
    const isDisabled = type === 'Disabled';
    const classNames = [
      styles.link,
      styles[`align-${alignment.toLowerCase()}`],
      isDisabled && styles.disabled,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <a
        ref={ref}
        className={classNames}
        href={isDisabled ? undefined : href ?? '#'}
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : rest.tabIndex}
        data-figma-alignment={alignment}
        data-figma-type={type}
        onClick={(event) => {
          if (isDisabled) {
            event.preventDefault();
            return;
          }

          onClick?.(event);
        }}
        {...rest}
      >
        {type === 'Left Icon' && (leftIconSlot ?? <RTIcon name="play" size={16} className={styles.icon} />)}
        <span className={styles.label}>{text}</span>
        {type === 'Right Icon' && (
          rightIconSlot ?? <RTIcon name="arrow-forward" size={16} className={styles.icon} />
        )}
      </a>
    );
  }
);

TextLink.displayName = 'TextLink';

export default TextLink;
