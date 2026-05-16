import React from 'react';
import clsx from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className, ...rest }) => {
  return (
    <div
      className={clsx(
        'rounded-lg shadow-md bg-white dark:bg-gray-800 p-4',
        'border border-transparent hover:border-[var(--color-gold)] transition-colors',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<CardProps> = ({ children, className, ...rest }) => (
  <div className={clsx('p-4 border-b border-gray-200 dark:border-gray-700', className)} {...rest}>
    {children}
  </div>
);

export const CardTitle: React.FC<CardProps> = ({ children, className, ...rest }) => (
  <h2 className={clsx('text-lg font-bold', className)} {...rest}>
    {children}
  </h2>
);

export const CardContent: React.FC<CardProps> = ({ children, className, ...rest }) => (
  <div className={clsx('p-4', className)} {...rest}>
    {children}
  </div>
);

export const CardFooter: React.FC<CardProps> = ({ children, className, ...rest }) => (
  <div className={clsx('p-4 border-t border-gray-200 dark:border-gray-700', className)} {...rest}>
    {children}
  </div>
);

export default Card;
