import React from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

interface PrimaryButtonProps {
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
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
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
}) => {
  const sizeClasses = {
    sm: 'px-3.5 py-1.5 text-xs font-semibold',
    md: 'px-5 py-2.5 text-sm font-bold tracking-wide',
    lg: 'px-7 py-3.5 text-base font-bold tracking-wider',
  };

  const baseClasses = `
    relative inline-flex items-center justify-center gap-2
    font-thai font-bold transition-all duration-200 cursor-pointer
    select-none overflow-hidden whitespace-nowrap rounded-xl
    bg-gradient-to-r from-sky-500 to-blue-600
    text-white
    shadow-md shadow-sky-500/25
    hover:shadow-lg hover:shadow-blue-500/35
    hover:brightness-105 active:scale-[0.98]
    disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none
    border border-sky-400/40
    ${fullWidth ? 'w-full' : ''}
    ${sizeClasses[size]}
    ${className}
  `;

  const content = (
    <>
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin text-white" />
      ) : (
        icon && <span className="inline-flex shrink-0 text-white">{icon}</span>
      )}
      <span className="relative z-10 text-white">{children}</span>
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
