import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'danger';

const styles: Record<Variant, string> = {
  primary: 'bg-accent text-accent-contrast hover:opacity-90',
  secondary: 'bg-surface text-fg border border-border hover:bg-surface-sunken',
  danger: 'bg-danger text-white hover:opacity-90',
};

export function Button({
  variant = 'secondary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={`inline-flex h-8 items-center gap-2 rounded-control px-3 text-[13px] font-medium disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-accent ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
