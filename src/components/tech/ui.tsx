import { forwardRef, type ButtonHTMLAttributes, type ComponentProps, type ReactNode } from 'react';
import Link from 'next/link';

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0';
const variants = {
  cta: 'bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6 text-xs font-semibold',
  subtle: 'border border-border bg-card text-foreground hover:bg-secondary h-11 px-6 text-xs font-semibold',
  ghost: 'hover:bg-accent hover:text-accent-foreground h-9 w-9',
} as const;
export type Variant = keyof typeof variants;

export const btn = (variant: Variant, extra = '') => `${base} ${variants[variant]} ${extra}`.trim();

export function ButtonLink({
  href,
  variant = 'cta',
  className = '',
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={btn(variant, className)}>
      {children}
    </Link>
  );
}

export function Button({
  variant = 'cta',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={btn(variant, className)} {...props} />;
}

const field =
  'flex w-full rounded-md border border-input bg-transparent px-3 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring md:text-sm';

export const Input = forwardRef<HTMLInputElement, ComponentProps<'input'>>(({ className = '', ...props }, ref) => (
  <input ref={ref} className={`${field} h-9 py-1 ${className}`} {...props} />
));
Input.displayName = 'Input';

export const Textarea = forwardRef<HTMLTextAreaElement, ComponentProps<'textarea'>>(
  ({ className = '', ...props }, ref) => <textarea ref={ref} className={`${field} min-h-[60px] py-2 ${className}`} {...props} />,
);
Textarea.displayName = 'Textarea';
