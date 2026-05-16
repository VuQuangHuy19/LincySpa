import React, { forwardRef } from 'react';
import { cn } from '../../lib/utils';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  className?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className={cn('flex flex-col space-y-1', className)}>
        {label && (
          <label className="text-sm font-medium text-text-dark dark:text-white">{label}</label>
        )}
        <input
          ref={ref}
          className={cn(
            'px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold bg-white dark:bg-gray-800 text-text-dark dark:text-white',
            error && 'border-red-500'
          )}
          {...props}
        />
        {error && <p className="text-red-500 text-xs">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
