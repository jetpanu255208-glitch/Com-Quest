import React from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

interface SecondaryButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'outline' | 'ghost' | 'teacher';
}

export const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  children,
  href,
  onClick,
  type = 'button',
  disabled = false,
  loading = false,
  icon,
  fullWidth = false,
  className = '',
  size = 'md',
  variant = 'outline',
}) => {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs font-semibold',
    md: 'px-5 py-2.5 text-sm font-semibold tracking-wide',
    lg: 'px-6 py-3.5 text-base font-semibold tracking-wider',
  };

  const variantClasses = {
    outline: `
      bg-[var(--bg-surface)] hover:bg-[var(--accent-badge-bg)]
      text-[var(--neon-accent)]
      border border-[var(--border-color)] hover:border-[var(--neon-accent)]
      shadow-sm
    `,
    ghost: `
      bg-transparent hover:bg-[var(--accent-badge-bg)]
      text-[var(--text-secondary)] hover:text-[var(--text-primary)]
      border border-transparent hover:border-[var(--border-color)]
    `,
    teacher: `
      bg-amber-50 dark:bg-amber-950/30 hover:bg-amber-100 dark:hover:bg-amber-900/40
      text-amber-700 dark:text-amber-300
      border border-amber-300 dark:border-amber-500/40 hover:border-amber-400
    `,
  };

  const baseClasses = `
    relative inline-flex items-center justify-center gap-2
    font-thai font-semibold transition-all duration-200 cursor-pointer
    select-none backdrop-blur-md active:scale-[0.98] whitespace-nowrap rounded-xl
    disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none
    ${fullWidth ? 'w-full' : ''}
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${className}
  `;

  const content = (
    <>
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : (
        icon && <span className="inline-flex shrink-0">{icon}</span>
      )}
      <span className="relative z-10">{children}</span>
    </>
  );

  if (href && !disabled && !loading) {
    return (
      <Link href={href} className={baseClasses} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={baseClasses}
    >
      {content}
    </button>
  );
};
