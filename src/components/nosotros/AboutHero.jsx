import React from 'react';
import { motion } from 'framer-motion';
import { Counter, EASE_OUT } from '@/components/motion/primitives.jsx';
import { Chalk, Pencil, inView } from '@/components/home/paper.jsx';

/* La respuesta corregida: "Hacemos software" tachado, y la versión que vale */
const traction = [
  { value: '1.200+', label: 'Instituciones', color: '#E52625', rotate: -3 },
  { value: '700k', label: 'Usuarios activos', color: '#0672D6', rotate: 2 },
  { value: '90%', label: 'Tasa de retención', color: '#1f7a4d', rotate: -1.5 },
  { value: 'ODS 4', label: 'Impacto global', color: '#8a4fbf', rotate: 3 },
];

/* Cubo de madera que cae sobre el estante */
function Block({ item, delay }) {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: -170, rotate: item.rotate * 8 }}
        whileInView={{ opacity: 1, y: 0, rotate: item.rotate }}
        viewport={inView}
        transition={{ type: 'spring', stiffness: 150, damping: 11, delay, opacity: { duration: 0.2, delay } }}
        whileHover={{ y: -14, rotate: 0, transition: { type: 'spring', stiffness: 300, damping: 10 } }}
        style={{ originY: 1 }}
        className="relative z-10 flex aspect-square w-[9.25rem] items-center justify-center rounded-[14px] bg-[#e8bd80] bg-[repeating-linear-gradient(3deg,rgba(120,70,15,0.14)_0_2px,transparent_2px_10px)] p-2.5 shadow-[inset_0_3px_0_rgba(255,245,220,0.7),inset_-7px_-8px_0_rgba(110,62,15,0.28),0_22px_26px_-16px_rgba(50,25,5,0.8)] sm:w-44 lg:w-48"
      >
        <div style={{ borderColor: item.color, color: item.color }} className="flex h-full w-full flex-col items-center justify-center rounded-[9px] border-[5px] bg-[#f7ddb3] text-center">
          <span className="text-[2rem] font-bold leading-none tracking-[-0.04em] sm:text-[2.6rem]"><Counter value={item.value} /></span>
          <span className="mt-1.5 px-1 text-xs font-bold leading-tight text-zinc-900 sm:text-base">{item.label}</span>
        </div>
      </motion.div>
      {/* Estante */}
      <div aria-hidden className="h-6 w-full bg-gradient-to-b from-[#b98247] via-[#94632f] to-[#6b4219] shadow-[0_20px_24px_-14px_rgba(50,25,5,0.7)]" />
    </div>
  );
}

export function AboutHero() {
  return (
    <section className="relative overflow-hidden px-3 pb-12 pt-28 md:px-6 md:pb-20 md:pt-36">
      <motion.div
        initial={{ opacity: 0, y: 80, rotate: 3 }}
        animate={{ opacity: 1, y: 0, rotate: -0.6 }}
        transition={{ duration: 1, ease: EASE_OUT }}
        className="relative mx-auto max-w-6xl rounded-[8px] bg-[#fffdf8] text-zinc-900 shadow-[0_45px_90px_-40px_rgba(60,30,10,0.7)]"
      >
        {/* Renglones, margen y agujeros */}
        <div aria-hidden className="absolute inset-0 rounded-[8px] bg-[linear-gradient(transparent_47px,rgba(6,114,214,0.17)_47px)] bg-[length:100%_48px] bg-[position:0_22px]" />
        <div aria-hidden className="absolute inset-y-0 left-10 w-0.5 bg-brand/45 md:left-24" />
        <div aria-hidden className="absolute inset-y-0 left-3 flex flex-col justify-around md:left-9">
          {[0, 1, 2].map((i) => <span key={i} className="h-4 w-4 rounded-full bg-zinc-900/25 shadow-[inset_0_2px_3px_rgba(0,0,0,0.5)] md:h-6 md:w-6" />)}
        </div>

        <div className="relative py-14 pl-14 pr-5 sm:pr-10 md:py-20 md:pl-36 md:pr-16">
          <h1 aria-label="No hacemos software. Transformamos la educación." className="mb-9 font-bold tracking-[-0.045em]">
            <motion.span
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="relative mb-5 block w-fit text-[1.9rem] leading-none text-zinc-500 sm:text-5xl md:text-6xl"
            >
              Hacemos software.
              <Chalk viewBox="0 0 400 60" d="M4 38C70 18 120 44 190 26s130-8 206 2" color="#E52625" width={5} delay={1.2} duration={0.5} className="absolute -inset-x-[2%] inset-y-0 h-full w-[104%]" />
              <Chalk viewBox="0 0 400 60" d="M396 18C320 46 260 14 200 36S70 42 6 24" color="#E52625" width={5} delay={1.6} duration={0.5} className="absolute -inset-x-[2%] inset-y-0 h-full w-[104%]" />
            </motion.span>
            <motion.span
              aria-hidden
              initial={{ clipPath: 'inset(-20% 100% -20% 0)' }}
              animate={{ clipPath: 'inset(-20% -5% -20% 0)' }}
              transition={{ delay: 2, duration: 1.1, ease: 'easeInOut' }}
              className="block text-[2.55rem] leading-[1.03] sm:text-7xl md:text-[5.75rem]"
            >
              Transformamos<br /><span className="text-brand">la educación.</span>
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: EASE_OUT }}
            className="max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg md:text-xl"
          >
            Somos un equipo de profesionales interdisciplinarios apostando a la innovación tecnológica para desarrollar propuestas de inclusión, equidad e igualdad de oportunidades en LATAM.
          </motion.p>
        </div>
        <motion.div
          aria-hidden
          initial={{ opacity: 0, x: 160, y: 60 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 1, type: 'spring', stiffness: 60, damping: 13 }}
          className="absolute -right-10 bottom-24 hidden lg:block"
        >
          <Pencil color="#E52625" className="w-72 rotate-[-128deg]">{null}</Pencil>
        </motion.div>
      </motion.div>

      <div className="mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-y-14 md:mt-28 lg:grid-cols-4">
        {traction.map((t, i) => <Block key={t.label} item={t} delay={0.1 + i * 0.16} />)}
      </div>
    </section>
  );
}
