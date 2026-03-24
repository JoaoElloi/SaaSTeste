import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  prefix?: string;
  suffix?: string;
  helperText?: string;
}

export function Input({
  label,
  error,
  prefix,
  suffix,
  helperText,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={inputId}
        className="text-sm font-medium text-[var(--text-secondary)] tracking-wide"
      >
        {label}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3 text-[var(--text-muted)] font-mono text-sm pointer-events-none">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          className={`
            w-full bg-[var(--bg-elevated)] border rounded-lg py-2.5 text-[var(--text-primary)]
            placeholder:text-[var(--text-muted)] text-sm
            focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent
            transition-all duration-200
            ${error ? 'border-[var(--danger)]' : 'border-[var(--border)]'}
            ${prefix ? 'pl-8' : 'pl-3'}
            ${suffix ? 'pr-8' : 'pr-3'}
            ${className}
          `}
          aria-label={label}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
        {suffix && (
          <span className="absolute right-3 text-[var(--text-muted)] text-sm pointer-events-none">
            {suffix}
          </span>
        )}
      </div>
      {error && (
        <p id={`${inputId}-error`} className="text-xs text-[var(--danger)]">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p id={`${inputId}-helper`} className="text-xs text-[var(--text-muted)]">
          {helperText}
        </p>
      )}
    </div>
  );
}
