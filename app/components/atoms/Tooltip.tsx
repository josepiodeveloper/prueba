'use client';

import  { FC, ReactNode, useState, useId } from 'react';
import { cn } from '@/app/lib/utils';

interface TooltipProps {
  children: ReactNode;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

const Tooltip: FC<TooltipProps> = ({
  children,
  content,
  position = 'top',
  className
}) => {
  const uniqueId = useId();
  const [isVisible, setIsVisible] = useState(false);

  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      <div 
        id={uniqueId}
        key={uniqueId}
        className={cn(
          "absolute z-10 px-3 py-2 text-xs font-medium text-white bg-gray-800 rounded-md shadow-sm whitespace-nowrap",
          "transition-all duration-200 ease-in-out",
          positionClasses[position],
          className,
          isVisible 
            ? "opacity-100 translate-y-0 scale-100" 
            : "opacity-0 translate-y-1 scale-95 invisible"
        )}
      >
        {content}
        <div 
          className={cn(
            "absolute w-2 h-2 bg-gray-800 transform rotate-45",
            {
              'bottom-[-4px] left-1/2 -translate-x-1/2': position === 'top',
              'top-[-4px] left-1/2 -translate-x-1/2': position === 'bottom',
              'top-1/2 -translate-y-1/2 right-[-4px]': position === 'left',
              'top-1/2 -translate-y-1/2 left-[-4px]': position === 'right',
            }
          )}
        />
      </div>
      {children}
    </div>
  );
};

export default Tooltip;
