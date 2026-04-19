import React from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className,
  id,
  ...props
}) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label htmlFor={id} className="text-xs uppercase tracking-widest font-semibold text-gray-500">
          {label}
        </label>
      )}
      <input
        id={id}
        className={cn(
          "w-full px-4 py-3 bg-lunaa-beige border-none focus:ring-1 focus:ring-lunaa-dark transition-all duration-300 outline-none placeholder:text-gray-400 text-sm",
          error && "ring-1 ring-red-500",
          className
        )}
        {...props}
      />
      {error && <span className="text-[10px] text-red-500 uppercase tracking-tighter">{error}</span>}
    </div>
  );
};
