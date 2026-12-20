import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  fullWidth?: boolean
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-walnut text-ivory hover:bg-charcoal border-walnut',
  secondary:
    'bg-transparent text-walnut border-walnut hover:bg-walnut hover:text-ivory',
  ghost:
    'bg-transparent text-charcoal border-transparent hover:bg-sand/30',
}

export default function Button({
  variant = 'primary',
  fullWidth = false,
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={[
        'inline-flex min-h-12 items-center justify-center gap-2',
        'border px-7 py-3 text-xs font-semibold uppercase',
        'tracking-[0.14em] transition-colors duration-300',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}
