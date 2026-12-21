import React from 'react';
import { motion } from 'framer-motion';
import { Reveal, SplitText } from '@/components/motion/primitives.jsx';
import { GlassButton, GlowButton } from '@/components/motion/ui.jsx';
import { ARANA, Pencil, inView } from '@/components/home/paper.jsx';
import { cn } from '@/lib/utils';

/* Campo de la etiqueta que se completa a mano */
function HandField({ label, children, delay }) {
  return (
    <p className="flex min-w-0 flex-1 items-end gap-3 text-left text-sm font-bold text-zinc-600 sm:text-base">
      {label}
      <span className="flex-1 border-b-2 border-dotted border-zinc-400">
        <motion.span
          initial={{ clipPath: 'inset(-20% 100% -20% 0)' }}
          whileInView={{ clipPath: 'inset(-20% -5% -20% 0)' }}
          viewport={inView}
          transition={{ delay, duration: 0.9, ease: 'easeInOut' }}
          className="inline-block whitespace-nowrap px-1 font-hand text-2xl font-bold leading-none text-[#22408f] sm:text-3xl"
        >
          {children}
        </motion.span>
      </span>
    </p>
  );
}

/* Cierre de página: un cuaderno forrado, con su etiqueta */
export function CtaPanel({ title, subtitle, button, to = '/contacto', tone = 'brand', secondary }) {
  return (
    <section className="overflow-x-clip px-3 py-12 md:px-6 md:py-20">
      <Reveal y={60} blur={false} className="relative mx-auto max-w-5xl">
        <div className={cn(
          'relative overflow-hidden rounded-r-[1.75rem] rounded-l-lg py-10 pl-10 pr-4 shadow-[0_45px_90px_-35px_rgba(70,10,10,0.75)] sm:py-14 sm:pl-20 sm:pr-10 md:py-20 md:pl-28 md:pr-16',
          tone === 'gov' ? 'bg-gov' : 'bg-brand',
        )}
        >
          <div aria-hidden style={{ backgroundImage: ARANA }} className="absolute inset-0 opacity-40" />
          {/* Lomo */}
          <div aria-hidden className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/45 via-black/15 to-black/35 sm:w-12" />
          <div aria-hidden className="absolute inset-y-0 left-6 w-3 bg-gradient-to-r from-black/25 to-transparent sm:left-12 sm:w-5" />

          {/* Etiqueta */}
          <div className="relative rounded-[10px] bg-[#fffdf8] p-2 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.55)] sm:p-3">
            <div className={cn('rounded-[6px] border-[3px] px-5 pb-8 pt-10 text-center sm:px-10 sm:pb-10 sm:pt-14', tone === 'gov' ? 'border-gov' : 'border-brand')}>
              <SplitText
                as="h2"
                segments={title}
                className="mx-auto mb-5 max-w-2xl text-[2.1rem] font-bold leading-[1.06] tracking-[-0.035em] text-zinc-900 sm:text-5xl md:text-[3.5rem]"
              />
              <Reveal delay={0.2}>
                <p className="mx-auto mb-8 max-w-xl text-balance text-base leading-relaxed text-zinc-700 sm:text-lg md:text-xl">{subtitle}</p>
              </Reveal>
              <Reveal delay={0.3} className="mb-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                <GlowButton to={to} size="lg" tone={tone} className="whitespace-nowrap px-6 sm:px-8">{button}</GlowButton>
                {secondary && (
                  <GlassButton to={secondary.to || '/contacto'} size="lg" className={cn('whitespace-nowrap !border-zinc-300 !bg-white !text-zinc-900 !shadow-none hover:!bg-zinc-50', secondary.className)}>
                    {secondary.label}
                  </GlassButton>
                )}
              </Reveal>
              <div aria-hidden className="mx-auto flex max-w-xl flex-col gap-4 sm:flex-row sm:gap-6">
                <HandField label="Institución:" delay={0.6}>la tuya</HandField>
                <HandField label="Empieza:" delay={1.3}>¡hoy mismo!</HandField>
              </div>
            </div>
          </div>
        </div>

        {/* Lápiz apoyado sobre el cuaderno */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0, x: 120, rotate: 20 }}
          whileInView={{ opacity: 1, x: 0, rotate: -62 }}
          viewport={inView}
          transition={{ type: 'spring', stiffness: 50, damping: 12, delay: 0.5 }}
          className="pointer-events-none absolute -right-36 bottom-24 z-10 hidden w-[340px] lg:block"
        >
          <Pencil color="#ffc93c" className="w-full">{null}</Pencil>
        </motion.div>
      </Reveal>
    </section>
  );
}
