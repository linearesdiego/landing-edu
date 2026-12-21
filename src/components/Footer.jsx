import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Mail, Youtube } from 'lucide-react';
import { GlowButton } from '@/components/motion/ui.jsx';
import { inView } from '@/components/home/paper.jsx';
import { cn } from '@/lib/utils';

/* El pie es la biblioteca de la escuela: cada link es un libro del estante */
const letters = [
  { ch: 'N', color: '#E52625', rotate: -3 },
  { ch: 'O', color: '#0672D6', rotate: 2 },
  { ch: 'D', color: '#1f7a4d', rotate: -1 },
  { ch: 'O', color: '#8a4fbf', rotate: 3 },
  { ch: 'S', color: '#c2410c', rotate: -4 },
];

const books = [
  { label: 'Inicio', to: '/', color: '#B21D1D', h: 'h-[148px] md:h-[188px]', w: 'w-10 md:w-[4.25rem]' },
  { label: 'Plataforma', to: '/plataforma', color: '#0558A8', h: 'h-[176px] md:h-[222px]', w: 'w-11 md:w-20' },
  { label: 'Nosotros', to: '/nosotros', color: '#17613c', h: 'h-[160px] md:h-[200px]', w: 'w-10 md:w-[4.25rem]' },
  { label: 'Contacto', to: '/contacto', color: '#f2bd35', dark: true, h: 'h-[170px] md:h-[214px]', w: 'w-10 md:w-[4.5rem]' },
  { label: 'Ingresar', href: 'https://appweb.e-nodos.com.ar/', color: '#6d3aa0', h: 'h-[154px] md:h-[194px]', w: 'w-10 md:w-[4.25rem]', lean: true },
];
const legal = [
  { label: 'Términos', to: '/terminos', color: '#9a3412', w: 'w-[7.5rem] md:w-52' },
  { label: 'Privacidad', to: '/privacidad', color: '#0f5f59', w: 'w-[6.9rem] md:w-48' },
];

// Completar con las URL reales: cada red aparece sola cuando tiene su link
const socials = [
  { label: 'LinkedIn', icon: Linkedin, url: '' },
  { label: 'Instagram', icon: Instagram, url: '' },
  { label: 'Facebook', icon: Facebook, url: '' },
  { label: 'YouTube', icon: Youtube, url: '' },
].filter((s) => s.url);

const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#ffe27a]';

function BookLink({ to, href, ...props }) {
  return to ? <Link to={to} {...props} /> : <a href={href} {...props} />;
}

const Plank = ({ className }) => (
  <div aria-hidden className={cn('relative h-5 bg-gradient-to-b from-[#c99459] via-[#a36d38] to-[#6b4219] shadow-[0_16px_20px_-6px_rgba(0,0,0,0.6)] md:h-7', className)} />
);

function StandingBook({ book, delay }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: -70, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: book.lean ? -5 : 0 }}
      viewport={inView}
      transition={{ type: 'spring', stiffness: 170, damping: 15, delay }}
      style={{ originX: 0, originY: 1 }}
      className={cn('shrink-0', book.lean && 'ml-3 md:ml-[1.1rem]')}
    >
      <BookLink
        to={book.to}
        href={book.href}
        style={{ backgroundColor: book.color }}
        className={cn(
          'relative flex items-center justify-center rounded-t-[5px] bg-[linear-gradient(90deg,rgba(255,255,255,0.28),transparent_28%_72%,rgba(0,0,0,0.32))] shadow-[3px_0_8px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out hover:-translate-y-4 focus-visible:-translate-y-4',
          FOCUS,
          book.h,
          book.w,
        )}
      >
        <span aria-hidden className="absolute inset-x-0 top-3 h-1.5 border-y border-[#ffe9a8]/80 md:top-5 md:h-2" />
        <span aria-hidden className="absolute inset-x-0 bottom-3 h-1.5 border-y border-[#ffe9a8]/80 md:bottom-5 md:h-2" />
        <span className={cn('rotate-180 text-base font-bold tracking-wide [writing-mode:vertical-rl] md:text-xl', book.dark ? 'text-zinc-900' : 'text-white')}>{book.label}</span>
      </BookLink>
    </motion.li>
  );
}

/* Adornos del estante */
function Globe() {
  return (
    <svg aria-hidden viewBox="0 0 150 200" className="hidden h-44 shrink-0 xl:block">
      <path d="M75 14a72 72 0 0 1 0 144" fill="none" stroke="#e0b25a" strokeWidth="7" strokeLinecap="round" />
      <path d="M71 158h8v24h-8z" fill="#b98247" /><path d="M38 182h74l8 18H30Z" fill="#8f5d2c" />
      <circle cx="75" cy="86" r="58" fill="#2f8fd6" />
      <path d="M44 48c14-12 30-8 34 4s-10 14-8 24-14 12-22 4-16-20-4-32ZM86 88c14-6 30 0 30 14s-16 34-26 30-6-16-12-24 0-16 8-20ZM96 44c8-2 18 6 20 14s-12 8-18 2-10-14-2-16Z" fill="#5cb673" />
      <path d="M36 62a44 44 0 0 1 26-28" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.5" fill="none" />
    </svg>
  );
}

function PencilCup() {
  return (
    <svg aria-hidden viewBox="0 0 130 190" className="hidden h-40 shrink-0 lg:block">
      {[[28, '#E52625', -12], [54, '#ffc93c', -3], [78, '#0672D6', 6], [98, '#1f7a4d', 15]].map(([x, c, r]) => (
        <g key={c} transform={`rotate(${r} ${x} 150)`}>
          <path d={`M${x - 8} 40h16v110h-16z`} fill={c} /><path d={`M${x - 8} 40l8-24 8 24Z`} fill="#ecc793" /><path d={`M${x - 3} 25l3-9 3 9Z`} fill={c} /><path d={`M${x + 3} 40h5v110h-5z`} fill="#000" opacity="0.18" />
        </g>
      ))}
      <path d="M18 92h94l-8 98H26Z" fill="#fffdf8" /><path d="M18 92h94l-1.500 16h-91Z" fill="#E52625" /><path d="M88 92h24l-8 98H84Z" fill="#000" opacity="0.1" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-12 bg-[#3d2412] text-white md:mt-20">
      <Plank className="z-10" />

      {/* Estante 1: los cubos y la marca */}
      <div className="bg-[#4f3019] bg-[radial-gradient(ellipse_60%_90%_at_30%_100%,rgba(255,214,150,0.2),transparent),repeating-linear-gradient(90deg,rgba(0,0,0,0.16)_0_2px,transparent_2px_150px)] shadow-[inset_0_22px_30px_-10px_rgba(0,0,0,0.7)]">
        <div className="container-custom flex max-w-7xl flex-col justify-between gap-12 pt-14 md:pt-20 lg:flex-row lg:items-end">
          <div className="order-2 lg:order-1">
            <Link to="/" aria-label="NODOS, ir al inicio" className={cn('flex w-fit items-end gap-1.5 rounded-md sm:gap-3', FOCUS)}>
              {letters.map((l, i) => (
                <motion.span
                  key={i}
                  aria-hidden
                  initial={{ opacity: 0, y: -150, rotate: l.rotate * 9 }}
                  whileInView={{ opacity: 1, y: 0, rotate: l.rotate }}
                  viewport={inView}
                  transition={{ type: 'spring', stiffness: 150, damping: 11, delay: i * 0.12, opacity: { duration: 0.2, delay: i * 0.12 } }}
                  whileHover={{ y: -16, rotate: 0, transition: { type: 'spring', stiffness: 320, damping: 10 } }}
                  style={{ originY: 1 }}
                  className="flex aspect-square w-[3.9rem] rounded-[10px] bg-[#e8bd80] bg-[repeating-linear-gradient(3deg,rgba(120,70,15,0.15)_0_2px,transparent_2px_9px)] p-1.5 shadow-[inset_0_2px_0_rgba(255,245,220,0.75),inset_-4px_-5px_0_rgba(110,62,15,0.3),0_14px_18px_-8px_rgba(0,0,0,0.75)] sm:w-28 sm:rounded-[14px] sm:p-2.5 lg:w-[8.25rem]"
                >
                  <span style={{ borderColor: l.color, color: l.color }} className="flex h-full w-full items-center justify-center rounded-[6px] border-[3px] bg-[#f7ddb3] text-4xl font-black leading-none sm:rounded-[9px] sm:border-[5px] sm:text-7xl lg:text-[5.25rem]">
                    {l.ch}
                  </span>
                </motion.span>
              ))}
            </Link>
          </div>

          <div className="order-1 max-w-md lg:order-2 lg:pb-12">
            <p className="mb-7 text-xl font-bold leading-snug tracking-tight md:text-2xl">
              Transformamos la gestión educativa conectando a toda tu comunidad en una única plataforma integral.
            </p>
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
              <GlowButton to="/contacto#agendar" size="md" className={cn('whitespace-nowrap text-base', FOCUS)}>Agendar Demo</GlowButton>
              <a href="mailto:hola@e-nodos.com" className={cn('inline-flex items-center gap-2.5 rounded-sm text-lg font-bold underline decoration-[#ffe27a] decoration-2 underline-offset-[6px] hover:text-[#ffe27a]', FOCUS)}>
                <Mail aria-hidden className="h-5 w-5 text-[#ffe27a]" /> hola@e-nodos.com
              </a>
            </div>
            {socials.length > 0 && (
              <ul className="mt-7 flex gap-3">
                {socials.map(({ label, icon: Icon, url }) => (
                  <li key={label}>
                    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className={cn('flex h-11 w-11 items-center justify-center rounded-full bg-[#fffdf8] text-[#4f3019] transition-colors hover:bg-brand hover:text-white', FOCUS)}>
                      <Icon className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      <Plank className="z-10" />

      {/* Estante 2: los links son libros */}
      <nav aria-label="Pie de página" className="overflow-hidden bg-[#442812] bg-[repeating-linear-gradient(90deg,rgba(0,0,0,0.16)_0_2px,transparent_2px_150px)] shadow-[inset_0_22px_30px_-10px_rgba(0,0,0,0.75)]">
        <div className="container-custom flex max-w-7xl items-end justify-between gap-2 pt-14 md:gap-8 md:pt-20">
          <ul className="flex items-end gap-px">
            {books.map((b, i) => <StandingBook key={b.label} book={b} delay={i * 0.08} />)}
          </ul>
          <PencilCup />
          <Globe />
          {/* Legales: libros acostados */}
          <ul className="flex shrink-0 flex-col items-center">
            {legal.map((b, i) => (
              <motion.li
                key={b.label}
                initial={{ opacity: 0, y: -60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ type: 'spring', stiffness: 170, damping: 15, delay: 0.6 - i * 0.12 }}
              >
                <Link
                  to={b.to}
                  style={{ backgroundColor: b.color }}
                  className={cn('relative flex h-11 items-center justify-center rounded-l-[5px] bg-[linear-gradient(rgba(255,255,255,0.25),transparent_30%_70%,rgba(0,0,0,0.35))] text-base font-bold tracking-wide text-white shadow-[0_5px_8px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-x-2 focus-visible:-translate-x-2 md:h-14 md:text-xl', FOCUS, b.w)}
                >
                  <span aria-hidden className="absolute inset-y-0 left-2 w-1 border-x border-[#ffe9a8]/80 md:left-4 md:w-1.5" />
                  {b.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </nav>
      <Plank className="z-10" />

      <p className="container-custom max-w-7xl py-6 text-center text-sm text-[#f3dfc3] md:py-7 md:text-left md:text-base">
        Copyright © {new Date().getFullYear()} Nodos Hub. Todos los derechos reservados.
      </p>
    </footer>
  );
}
