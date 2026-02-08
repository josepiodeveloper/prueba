'use client';

import { ReactNode, ButtonHTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';
import Tooltip from '@/app/components/atoms/Tooltip';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  variant?: 'default' | 'danger' | 'primary';
  tooltip?: string;
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
  size?: 'sm' | 'md' | 'lg';
}

const IconButton = ({
  icon,
  variant = 'default',
  tooltip,
  tooltipPosition = 'top',
  size = 'md',
  className,
  ...props
}: IconButtonProps) => {
  const baseStyles = "rounded-md transition-colors cursor-pointer";
  
  const variantStyles = {
    primary: "bg-gray-800 text-white hover:bg-gray-900",
    default: "bg-gray-100 hover:bg-gray-200 text-gray-600",
    danger: "bg-gray-100 hover:bg-red-200 text-gray-600 hover:text-red-700"
  };
  
  const sizeStyles = {
    sm: "p-1",
    md: "p-2",
    lg: "p-3"
  };
  
  const classes = twMerge(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const buttonElement = (
    <button className={classes} {...props}>
      {icon}
    </button>
  );

  if (tooltip) {
    return (
      <Tooltip content={tooltip} position={tooltipPosition}>
        {buttonElement}
      </Tooltip>
    );
  }

  return buttonElement;
};

export default IconButton;
