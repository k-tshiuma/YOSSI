import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  className?: string;
  type?: 'button' | 'submit';
}

export const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button' }: ButtonProps) => {
  const baseStyles = 'px-6 py-2.5 rounded-lg font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-primary text-on-primary hover:bg-opacity-90 shadow-lg shadow-black/5',
    secondary: 'bg-secondary text-on-secondary hover:bg-opacity-90',
    ghost: 'hover:bg-surface-container-high text-on-surface-variant',
    outline: 'border border-outline-variant hover:bg-surface-container-low text-on-surface'
  };

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};
