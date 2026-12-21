import React, { createContext, useContext } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/* Piezas de "útiles escolares" compartidas por las secciones de la home */
// Solo arriba y abajo: a los costados dejaría afuera lo que está cerca del borde en celulares
export const inView = { once: true, margin: '-80px 0px' };

/* true = mostrar todo ya en su lugar, sin animación de entrada */
export const StillContext = createContext(false);

/* Vetas del papel araña con el que se forran los cuadernos */
export const ARANA = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='420' height='420'><filter id='a' x='0' y='0' width='100%' height='100%'><feTurbulence type='turbulence' baseFrequency='0.019' numOctaves='2' seed='8' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 -17 0 0 0 1.5'/></filter><rect width='100%' height='100%' filter='url(#a)'/></svg>",
)}")`;

/* Trazo a mano (tiza o lápiz) que se dibuja al entrar en pantalla */
export function Chalk({ d, delay = 0, duration = 0.9, className, viewBox, color = '#fff', width = 3 }) {
  const still = useContext(StillContext);
  return (
    <svg aria-hidden viewBox={viewBox} fill="none" preserveAspectRatio="none" className={cn('pointer-events-none overflow-visible', className)}>
      <motion.path
        d={d}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        {...(still
          ? { initial: false, animate: { pathLength: 1, opacity: 0.9 } }
          : { initial: { pathLength: 0, opacity: 0 }, whileInView: { pathLength: 1, opacity: 0.9 }, viewport: { once: true } })}
        transition={{ delay, duration, ease: 'easeInOut' }}
      />
    </svg>
  );
}

export function Tape({ className }) {
  return <span className={cn('absolute z-20 h-6 w-20 bg-[#f3e7b8]/80 shadow-sm', className)} />;
}

/* Papel que cae en su lugar y se endereza al pasar el mouse */
export function Paper({ from, rotate, delay = 0, className, children }) {
  const still = useContext(StillContext);
  const place = { opacity: 1, x: 0, y: 0, rotate, scale: 1 };
  return (
    <motion.div
      {...(still
        ? { initial: false, animate: place }
        : { initial: { opacity: 0, x: from[0], y: from[1], rotate: from[2], scale: 1.12 }, whileInView: place, viewport: inView })}
      transition={{ type: 'spring', stiffness: 90, damping: 14, delay }}
      whileHover={{ rotate: 0, scale: 1.03, transition: { duration: 0.3 } }}
      className={cn('text-zinc-900 shadow-[0_24px_45px_-18px_rgba(0,0,0,0.75)]', className)}
    >
      {children}
    </motion.div>
  );
}

/* Lápiz de madera: goma, virola, cuerpo con texto y punta */
export function Pencil({ color, dark = false, className, children }) {
  return (
    <span className={cn('flex h-14 shrink-0 items-stretch drop-shadow-[0_10px_8px_rgba(60,30,10,0.28)] md:h-16', className)}>
      <span className="w-6 rounded-l-xl bg-gradient-to-b from-[#f7b3ad] via-[#ef8f88] to-[#c96c66]" />
      <span className="w-5 bg-[repeating-linear-gradient(90deg,rgba(0,0,0,0.18)_0_1px,transparent_1px_5px),linear-gradient(#f4f4f5,#a1a1aa_55%,#71717a)]" />
      <span
        style={{ backgroundColor: color }}
        className={cn(
          'flex min-w-0 flex-1 items-center gap-2.5 whitespace-nowrap bg-[linear-gradient(rgba(255,255,255,0.28)_0_26%,transparent_26%_74%,rgba(0,0,0,0.2)_74%)] px-6 text-base font-bold md:text-lg',
          dark ? 'text-zinc-900' : 'text-white',
        )}
      >
        {children}
      </span>
      <svg aria-hidden viewBox="0 0 44 64" preserveAspectRatio="none" className="-ml-px h-full w-11">
        <path d="M0 0 44 32 0 64Z" fill="#ecc793" />
        <path d="M0 0 44 32 0 17Z" fill="#f7dcb3" />
        <path d="M0 47 44 32 0 64Z" fill="#cfa36a" />
        <path d="M0 0q9 8 0 17 9 15 0 30 9 8 0 17Z" fill={color} />
        <path d="M30 21.8 44 32 30 42.2Z" fill={color} />
      </svg>
    </span>
  );
}
