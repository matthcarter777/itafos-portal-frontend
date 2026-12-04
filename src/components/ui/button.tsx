import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/components/ui/utils';
const variants = cva('inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-corporate-500 focus-visible:ring-offset-2', {
  variants: {
    variant: { default: 'bg-corporate-600 text-white hover:bg-corporate-700 shadow-sm', secondary: 'bg-navy-900 text-white hover:bg-navy-800', outline: 'border border-slate-200 bg-white text-navy-900 hover:bg-slate-50', ghost: 'text-slate-600 hover:bg-slate-100', destructive: 'bg-red-600 text-white hover:bg-red-700' },
    size: { default: 'h-11 px-5', sm: 'h-9 px-3.5 text-xs', lg: 'h-12 px-6', icon: 'h-10 w-10' }
  }, defaultVariants: { variant: 'default', size: 'default' }
});
export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof variants> & { asChild?: boolean };
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(variants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = 'Button';
