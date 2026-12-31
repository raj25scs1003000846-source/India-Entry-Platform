import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'gold' | 'outlineLight' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  withArrow?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-[#102B46] text-white hover:bg-[#193B5E] border border-[#102B46] shadow-sm',
  secondary:
    'bg-white text-[#102B46] hover:bg-[#F7F4ED] border border-[#D0D5DD] hover:border-[#C69A55]/70',
  gold:
    'bg-[#C69A55] text-[#0A1B2E] hover:bg-[#D4AD6B] border border-[#C69A55] font-semibold shadow-sm',
  outlineLight:
    'bg-white/10 text-white hover:bg-white/20 border border-white/40 backdrop-blur-[2px]',
  ghost:
    'bg-transparent text-[#102B46] hover:bg-[#F2F4F7] border border-transparent',
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-sm md:text-[15px]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  to,
  withArrow = false,
  className = '',
  children,
  ...rest
}) => {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69A55] disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
        {withArrow && <ArrowRight className="h-4 w-4 shrink-0" />}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
      {withArrow && <ArrowRight className="h-4 w-4 shrink-0" />}
    </button>
  );
};
