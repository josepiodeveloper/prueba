'use client';

import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';


interface AnimatedLayoutProps {
  children: ReactNode;
}

const AnimatedLayout = ({ children }: AnimatedLayoutProps) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="main-layout" 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default AnimatedLayout;

export const AnimatedCard = ({ 
  children, 
  className = '', 
  id 
}: { 
  children: ReactNode; 
  className?: string;
  id?: string | number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      layout
      layoutId={id ? `card-${id}` : undefined}
      transition={{ 
        duration: 0.2, 
        type: "spring", 
        stiffness: 300, 
        damping: 25 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

