import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Magnetic, Reveal, SplitText } from './primitives.jsx';

/* -------------------------------------------------------------------------- */
/* Buttons                                                                    */
/* -------------------------------------------------------------------------- */
const sizes = {
  md: 'h-11 px-6 text-sm',
  lg: 'h-14 px-8 text-base md:text-lg',
  xl: 'h-16 px-10 text-lg md:text-xl',
};

function ButtonShell({ to, href, onClick, type, children, className, disabled }) {
  if (to) return <Link to={to} className={className}>{children}</Link>;
  if (href) return <a href={href} className={className}>{children}</a>;
  return (
    <button type={type || 'button'} onClick={onClick} disabled={disabled} className={className}>
      {children}
    </button>
  );
}

export function GlowButton({ children, size = 'lg', arrow = true, magnetic = true, className, tone = 'brand', ...props }) {
  const tones = {
    brand: 'bg-gradient-to-br from-brand via-brand to-brand-dark text-white shadow-[0_10px_40px_-8px_rgba(229,38,37,0.65)] hover:shadow-[0_14px_50px_-6px_rgba(229,38,37,0.8)]',
    gov: 'bg-gradient-to-br from-gov-dark to-gov text-white shadow-[0_10px_40px_-8px_rgba(6,114,214,0.6)] hover:shadow-[0_14px_50px_-6px_rgba(6,114,214,0.75)]',
    light: 'bg-white text-zinc-900 shadow-[0_10px_40px_-10px_rgba(255,255,255,0.5)]',
  };
  const btn = (
    <ButtonShell
      {...props}
      className={cn(
        'group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-[box-shadow,transform] duration-300 active:scale-[0.97] disabled:opacity-60 disabled:pointer-events-none',
        sizes[size],
        tones[tone],
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-sweep" />
      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/25" />
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {arrow && <ArrowRight className="h-[1.1em] w-[1.1em] transition-transform duration-300 group-hover:translate-x-1" />}
      </span>
    </ButtonShell>
  );
  return magnetic ? <Magnetic className="w-full sm:w-auto">{btn}</Magnetic> : btn;
}

export function GlassButton({ children, size = 'lg', magnetic = true, className, ...props }) {
  const btn = (
    <ButtonShell
      {...props}
      className={cn(
        'glass group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full font-semibold text-zinc-800 dark:text-zinc-100 transition-all duration-300 hover:bg-white/70 dark:hover:bg-white/10 active:scale-[0.97]',
        sizes[size],
        className,
      )}
    >
      {children}
    </ButtonShell>
  );
  return magnetic ? <Magnetic className="w-full sm:w-auto">{btn}</Magnetic> : btn;
}

/* -------------------------------------------------------------------------- */
/* SectionHeading                                                             */
/* -------------------------------------------------------------------------- */
export function SectionHeading({ title, subtitle, align = 'center', className, titleClassName, dark = false }) {
  return (
    <div className={cn('flex flex-col gap-5', align === 'center' ? 'items-center text-center' : 'items-start text-left', className)}>
      <SplitText
        as="h2"
        segments={title}
        className={cn(
          'text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.05]',
          dark ? 'text-white' : 'text-zinc-900 dark:text-white',
          titleClassName,
        )}
      />
      {subtitle && (
        <Reveal delay={0.15}>
          <p className={cn('max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed', dark ? 'text-zinc-400' : 'text-zinc-600 dark:text-zinc-400', align === 'center' && 'mx-auto')}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* Icon tile used inside cards */
export function IconTile({ children, className }) {
  return (
    <div
      className={cn(
        'relative flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-2xl border border-white/40 dark:border-white/10 shadow-lg backdrop-blur-md',
        className,
      )}
    >
      {children}
    </div>
  );
}
