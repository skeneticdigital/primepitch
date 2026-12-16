import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline-light' | 'outline-dark';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
}

interface ButtonAsLink extends BaseProps {
  to: string;
  href?: never;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

interface ButtonAsExternal extends BaseProps {
  href: string;
  to?: never;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

interface ButtonAsButton extends BaseProps {
  to?: never;
  href?: never;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

type ButtonProps = ButtonAsLink | ButtonAsExternal | ButtonAsButton;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#C5A36A] text-[#101D35] border border-[#C5A36A] hover:bg-[#b59258] hover:border-[#b59258]',
  secondary:
    'bg-[#101D35] text-white border border-[#101D35] hover:bg-[#203D65] hover:border-[#203D65]',
  'outline-light':
    'bg-transparent text-white border border-white/40 hover:border-[#C5A36A] hover:text-[#C5A36A]',
  'outline-dark':
    'bg-transparent text-[#101D35] border border-[#101D35]/30 hover:border-[#101D35] hover:bg-[#101D35] hover:text-white',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[11px] tracking-[0.12em]',
  md: 'px-6 py-3 text-xs tracking-[0.12em]',
  lg: 'px-7 py-3.5 text-xs tracking-[0.14em]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  fullWidth = false,
  ...rest
}: ButtonProps) {
  const classes = [
    'inline-flex items-center justify-center gap-2 font-semibold uppercase transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('to' in rest && rest.to) {
    return (
      <Link to={rest.to} onClick={rest.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in rest && rest.href) {
    return (
      <a
        href={rest.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={rest.onClick}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={rest.type ?? 'button'}
      onClick={rest.onClick}
      disabled={rest.disabled}
      className={classes}
    >
      {children}
    </button>
  );
}
