import * as React from 'react';
import { cn } from './utils';
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => <input ref={ref} className={cn('h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-slate-400 focus:border-ring focus:outline-none focus:ring-2 focus:ring-primary/10 disabled:bg-muted disabled:text-slate-400', className)} {...props} />);
Input.displayName = 'Input';
