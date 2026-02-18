import { FC, ButtonHTMLAttributes } from 'react';
import { cn } from './utils';

type ButtonVariant = 'default' | 'ghost' | 'outline' | 'destructive';
type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantStyles: Record<ButtonVariant, string> = {
  default: 'bg-gray-900 text-white hover:bg-gray-800',
  ghost: 'hover:bg-gray-100 hover:text-gray-900',
  outline: 'border border-gray-200 bg-white hover:bg-gray-100',
  destructive: 'bg-red-500 text-white hover:bg-red-600',
};

const sizeStyles: Record<ButtonSize, string> = {
  default: 'h-10 px-4 py-2',
  sm: 'h-9 px-3',
  lg: 'h-11 px-8',
  icon: 'h-10 w-10',
};

export const Button: FC<ButtonProps> = ({
  className,
  variant = 'default',
  size = 'default',
  ...props
}) => (
  <button
    className={cn(
      'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm',
      'font-medium transition-colors focus-visible:outline-none focus-visible:ring-2',
      'focus-visible:ring-gray-950 focus-visible:ring-offset-2 disabled:pointer-events-none',
      'disabled:opacity-50',
      variantStyles[variant],
      sizeStyles[size],
      className
    )}
    {...props}
  />
);
