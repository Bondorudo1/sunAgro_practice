import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'link';
  /** Button size */
  size?: 'small' | 'medium' | 'large';
  /** Show icon on the right */
  showIcon?: boolean;
  /** Custom icon element */
  icon?: React.ReactNode;
  /** Icon position */
  iconPosition?: 'left' | 'right';
  /** Full width button */
  fullWidth?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Button text content */
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  showIcon = false,
  icon,
  iconPosition = 'right',
  fullWidth = false,
  className = '',
  children,
  ...props
}) => {
  const defaultIcon = (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M13.9997 25.6673C20.443 25.6673 25.6663 20.444 25.6663 14.0007C25.6663 7.55733 20.443 2.33398 13.9997 2.33398C7.55635 2.33398 2.33301 7.55733 2.33301 14.0007C2.33301 20.444 7.55635 25.6673 13.9997 25.6673Z" 
        fill="currentColor" 
        stroke="currentColor"
      />
      <path 
        d="M10.5 17.5L17.5 10.5M17.5 10.5H12.25M17.5 10.5V15.75" 
        stroke="white" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );

  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full-width' : '',
    className
  ].filter(Boolean).join(' ');

  const iconElement = icon || (showIcon ? defaultIcon : null);

  return (
    <button className={classes} {...props}>
      {iconPosition === 'left' && iconElement && (
        <span className="btn__icon btn__icon--left">
          {iconElement}
        </span>
      )}
      
      <span className="btn__text">{children}</span>
      
      {iconPosition === 'right' && iconElement && (
        <span className="btn__icon btn__icon--right">
          {iconElement}
        </span>
      )}
    </button>
  );
};

export default Button;