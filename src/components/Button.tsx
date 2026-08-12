import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'soft' | 'ghost' | 'white' | 'danger'
type Size = 'sm' | 'md' | 'lg'

interface BaseProps {
  variant?: Variant
  size?: Size
  block?: boolean
  children?: ReactNode
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, BaseProps {}

export function Button({ variant = 'primary', size = 'md', block, children, className, ...rest }: ButtonProps) {
  const classes = ['btn', `btn-${variant}`, `btn-${size}`, block ? 'btn-block' : '', className]
    .filter(Boolean)
    .join(' ')
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  )
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement>, BaseProps {}

export function ButtonLink({ variant = 'primary', size = 'md', block, children, className, ...rest }: ButtonLinkProps) {
  const classes = ['btn', `btn-${variant}`, `btn-${size}`, block ? 'btn-block' : '', className]
    .filter(Boolean)
    .join(' ')
  return (
    <a className={classes} {...rest}>
      {children}
    </a>
  )
}
