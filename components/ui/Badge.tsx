import React from 'react';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'accent';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border)]',
  success: 'bg-[var(--success)]/10 text-[var(--success)] border-[var(--success)]/30',
  warning: 'bg-[var(--warning)]/10 text-[var(--warning)] border-[var(--warning)]/30',
  danger: 'bg-[var(--danger)]/10 text-[var(--danger)] border-[var(--danger)]/30',
  accent: 'bg-[var(--accent)]/10 text-[var(--accent)] border-[var(--accent)]/30',
};

export function Badge({ children, variant = 'default', size = 'md', className = '' }: BadgeProps) {
  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border ${variantClasses[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
}
