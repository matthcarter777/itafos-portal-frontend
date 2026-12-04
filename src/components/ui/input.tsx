import * as React from 'react';
import { cn } from './utils';
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => <input ref={ref} className={cn('h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-corporate-500 focus:outline-none focus:ring-2 focus:ring-corporate-100 disabled:bg-slate-100 disabled:text-slate-400', className)} {...props} />);
Input.displayName = 'Input';
