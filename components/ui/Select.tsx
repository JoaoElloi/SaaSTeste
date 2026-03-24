import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
  helperText?: string;
}

export function Select({
  label,
  error,
  options,
  helperText,
  className = '',
  id,
  ...props
}: SelectProps) {
  const selectId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={selectId}
        className="text-sm font-medium text-[var(--text-secondary)] tracking-wide"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          className={`
            w-full bg-[var(--bg-elevated)] border rounded-lg px-3 py-2.5 text-[var(--text-primary)]
            text-sm appearance-none cursor-pointer pr-10
            focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent
            transition-all duration-200
            ${error ? 'border-[var(--danger)]' : 'border-[var(--border)]'}
            ${className}
          `}
          aria-label={label}
          aria-invalid={!!error}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[var(--bg-elevated)]">
              {opt.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && <p className="text-xs text-[var(--danger)]">{error}</p>}
      {helperText && !error && <p className="text-xs text-[var(--text-muted)]">{helperText}</p>}
    </div>
  );
}
