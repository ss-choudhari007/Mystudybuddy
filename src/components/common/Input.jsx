import React, { forwardRef, useId } from 'react';
import { cn } from '../../utils/cn';

const Input = forwardRef(({ label, error, className, id, ...props }, ref) => {
  const reactId = useId();
  const inputId = id || reactId;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-text-muted">
          {label}
        </label>
      )}
      <input
        id={inputId}
        ref={ref}
        className={cn(
          "bg-surface border border-slate-700 rounded-lg px-4 py-2.5 text-text placeholder-slate-500",
          "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          error && "border-danger focus:ring-danger/50 focus:border-danger",
          className
        )}
        {...props}
      />
      {error && <span className="text-xs text-danger mt-1">{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
