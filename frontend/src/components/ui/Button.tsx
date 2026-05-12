import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  className?: string;
  type?: 'button' | 'submit';
}

export const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button' }: ButtonProps) => {
  const baseStyles = 'px-6 py-2.5 rounded-full font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-primary text-on-primary hover:brightness-110 shadow-lg shadow-black/5',
    secondary: 'bg-secondary text-on-secondary hover:brightness-110',
    ghost: 'hover:bg-surface-container-high text-on-surface-variant',
    outline: 'border border-outline-variant hover:bg-surface-container-low text-on-surface'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
