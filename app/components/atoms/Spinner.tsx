'use client';

import { motion } from 'framer-motion';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
}

const Spinner = ({
  size = 'md',
  color = 'currentColor',
  className = '',
}: SpinnerProps) => {
  const sizeMap = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
  };

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <motion.div
        className={`${sizeMap[size]} border-2 rounded-full ${color !== 'currentColor' ? color : 'border-primary'}`}
        style={{ 
          borderTopColor: 'transparent',
          borderRightColor: 'transparent',
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 0.8,
          ease: "linear",
          repeat: Infinity
        }}
      />
    </div>
  );
};

export default Spinner;
