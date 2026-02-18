import { FC, HTMLAttributes } from 'react';
import { cn } from './utils';

type BadgeVariant = 'default' | 'outline' | 'secondary' | 'destructive';

type BadgeProps = HTMLAttributes<HTMLDivElement> & {
  variant?: BadgeVariant;
};

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-gray-900 text-white border-transparent',
  outline: 'bg-transparent border-gray-200 text-gray-900',
  secondary: 'bg-gray-100 text-gray-900 border-transparent',
  destructive: 'bg-red-500 text-white border-transparent',
};

export const Badge: FC<BadgeProps> = ({
  className,
  variant = 'default',
  ...props
}) => (
  <div
    className={cn(
      'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
      variantStyles[variant],
      className
    )}
    {...props}
  />
);
