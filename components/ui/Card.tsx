import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  elevated?: boolean;
  glowing?: boolean;
  padding?: 'sm' | 'md' | 'lg' | 'none';
}

export function Card({
  children,
  className = '',
  elevated = false,
  glowing = false,
  padding = 'md',
}: CardProps) {
  const bg = elevated ? 'bg-[var(--bg-elevated)]' : 'bg-[var(--bg-surface)]';
  const glow = glowing ? 'shadow-lg shadow-[var(--accent-glow)] border-[var(--accent)]/30' : '';

  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={`${bg} border border-[var(--border)] rounded-xl ${paddings[padding]} ${glow} ${className}`}
    >
      {children}
    </div>
  );
}
