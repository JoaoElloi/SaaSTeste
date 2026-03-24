import React, { forwardRef } from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  showCharCount?: boolean;
  maxCharCount?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      label,
      error,
      helperText,
      showCharCount = false,
      maxCharCount,
      className = '',
      id,
      value,
      ...props
    },
    ref
  ) {
    const textareaId = id ?? label?.toLowerCase().replace(/\s+/g, '-') ?? 'textarea';
    const charCount = typeof value === 'string' ? value.length : 0;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <div className="flex justify-between items-center">
            <label
              htmlFor={textareaId}
              className="text-sm font-medium text-[var(--text-secondary)] tracking-wide"
            >
              {label}
            </label>
            {showCharCount && (
              <span className="text-xs text-[var(--text-muted)] font-mono">
                {charCount}{maxCharCount ? `/${maxCharCount}` : ''}
              </span>
            )}
          </div>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          value={value}
          className={`
            w-full bg-[var(--bg-elevated)] border rounded-lg px-3 py-2.5 text-[var(--text-primary)]
            placeholder:text-[var(--text-muted)] text-sm resize-none
            focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent
            transition-all duration-200
            ${error ? 'border-[var(--danger)]' : 'border-[var(--border)]'}
            ${className}
          `}
          aria-label={label}
          aria-invalid={!!error}
          {...props}
        />
        {error && <p className="text-xs text-[var(--danger)]">{error}</p>}
        {helperText && !error && <p className="text-xs text-[var(--text-muted)]">{helperText}</p>}
      </div>
    );
  }
);
