import React from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '@/components/motion/primitives.jsx';
import { Chalk, inView } from '@/components/home/paper.jsx';

/* Los premios, en la vitrina de la escuela */
const metals = {
  silver: { light: '#ffffff', mid: '#c3c8d1', dark: '#767d8a', ink: '#3f4652' },
  gold: { light: '#fff3b8', mid: '#f2bd35', dark: '#a86d0c', ink: '#6b4304' },
};

function Trophy({ metal, children, className }) {
  const m = metals[metal];
  const id = `cup-${metal}`;
  return (
    <svg viewBox="0 0 160 210" className={className}>
      <defs>
        <linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor={m.dark} /><stop offset="0.28" stopColor={m.light} /><stop offset="0.55" stopColor={m.mid} /><stop offset="1" stopColor={m.dark} /></linearGradient>
      </defs>
      <path d="M40 30H16c-4 38 12 62 36 66M120 30h24c4 38-12 62-36 66" fill="none" stroke={`url(#${id})`} strokeWidth="10" strokeLinecap="round" />
      <path d="M34 14h92c0 62-14 104-46 112C48 118 34 76 34 14Z" fill={`url(#${id})`} />
      <ellipse cx="80" cy="14" rx="46" ry="8" fill={m.dark} /><ellipse cx="80" cy="13" rx="40" ry="5" fill={m.ink} opacity="0.45" />
      <path d="M70 122h20l5 38H65Z" fill={`url(#${id})`} /><path d="M50 158h60v12H50Z" fill={`url(#${id})`} />
      <path d="M38 170h84v34H38Z" fill="#3a2414" /><path d="M38 170h84v5H38Z" fill="#6b4219" />
      <text x="80" y="76" textAnchor="middle" fontSize="38" fontWeight="700" fill={m.ink}>{children}</text>
    </svg>
  );
}

function Plaque({ title, children }) {
  return (
    <div className="relative z-10 rounded-[5px] bg-gradient-to-br from-[#f6dc94] via-[#d9ab48] to-[#f0cf7c] px-5 py-4 text-center text-[#3a2406] shadow-[0_8px_14px_-6px_rgba(0,0,0,0.6),inset_0_0_0_2px_rgba(90,55,5,0.35)] sm:px-7">
      <h3 className="mb-1.5 text-xl font-bold leading-tight tracking-tight md:text-2xl">{title}</h3>
      <p className="text-sm leading-relaxed md:text-base">{children}</p>
    </div>
  );
}

function Shelf({ delay, trophies, children }) {
  return (
    <div className="relative flex min-w-0 flex-col bg-[radial-gradient(ellipse_70%_62%_at_50%_0%,rgba(255,226,160,0.85),transparent),linear-gradient(#6d4424,#4a2c15)] px-4 pb-6 pt-8 shadow-[inset_0_14px_24px_-8px_rgba(0,0,0,0.65)] sm:px-8 sm:pb-8">
      <span aria-hidden className="absolute left-1/2 top-0 h-2.5 w-16 -translate-x-1/2 rounded-b-full bg-[#fff6da] shadow-[0_0_30px_14px_rgba(255,236,180,0.55)]" />
      <div aria-hidden className="relative flex h-64 items-end justify-center gap-2 md:h-72">
        {trophies.map((t, i) => (
          <motion.div
            key={t.text}
            initial={{ opacity: 0, y: 60, scale: 0.7 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={inView}
            transition={{ type: 'spring', stiffness: 130, damping: 12, delay: delay + i * 0.18 }}
            whileHover={{ rotate: [0, -5, 5, -2, 0], transition: { duration: 0.6 } }}
            style={{ originY: 1 }}
            className="drop-shadow-[0_14px_10px_rgba(0,0,0,0.5)]"
          >
            <Trophy metal={t.metal} className={trophies.length > 1 ? 'h-44 w-auto sm:h-52 md:h-60' : 'h-60 w-auto md:h-[17rem]'}>{t.text}</Trophy>
          </motion.div>
        ))}
      </div>
      <div aria-hidden className="relative -mx-4 mb-5 h-4 bg-gradient-to-b from-[#c99459] to-[#7d5028] shadow-[0_10px_14px_-4px_rgba(0,0,0,0.6)] sm:-mx-8" />
      {children}
    </div>
  );
}

export function TrophyCase() {
  return (
    <section className="overflow-hidden px-3 py-12 md:px-6 md:py-20">
      <div className="container-custom mb-12 grid max-w-6xl items-end gap-6 md:mb-16 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <Reveal>
          <h2 className="text-[2.35rem] font-bold leading-[1.08] tracking-[-0.035em] text-zinc-900 dark:text-white sm:text-5xl md:text-6xl">
            Validación del mercado e{' '}
            <span className="relative inline-block text-brand dark:text-[#ff5a56]">
              instituciones.
              <Chalk viewBox="0 0 300 14" d="M3 9C60 3 120 4 170 7s90 2 127-3" color="#E52625" delay={0.6} className="absolute -bottom-[0.08em] left-0 h-[0.14em] w-full" />
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300 md:text-lg">
            Nuestro enfoque en mejora continua nos llevó a ser premiados nacionalmente en años consecutivos, garantizando la robustez y calidad de nuestros desarrollos.
          </p>
        </Reveal>
      </div>

      <Reveal y={60} blur={false} className="mx-auto max-w-6xl">
        <div className="rounded-t-[1.25rem] bg-gradient-to-b from-[#b98247] to-[#8f5d2c] px-3 pt-3 shadow-[0_45px_80px_-35px_rgba(50,25,5,0.8)] md:px-5 md:pt-5">
          <div className="relative grid gap-3 overflow-hidden rounded-t-[8px] md:grid-cols-2 md:gap-5">
            <Shelf delay={0.25} trophies={[{ metal: 'silver', text: '2°' }]}>
              <Plaque title="Emprendedor Argentino 2025">
                Obtuvimos el <strong>2do Puesto</strong> en el Concurso de Crecimiento y Expansión, otorgado por el Gobierno de San Juan.
              </Plaque>
            </Shelf>
            <Shelf delay={0.45} trophies={[{ metal: 'gold', text: '’24' }, { metal: 'gold', text: '’25' }]}>
              <Plaque title="Premio Excelencia 2024 y 2025">
                Reconocidos en la <strong>Competencia Nacional de Equipos de Innovación</strong> por nuestro impacto tecnológico.
              </Plaque>
            </Shelf>
            {/* Vidrio */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(112deg,transparent_20%,rgba(255,255,255,0.13)_20.3%_27%,transparent_27.3%_30%,rgba(255,255,255,0.1)_30.3%_33%,transparent_33.3%_70%,rgba(255,255,255,0.1)_70.3%_78%,transparent_78.3%)]" />
          </div>
          <div aria-hidden className="h-10 md:h-14" />
        </div>
        <div aria-hidden className="mx-[-0.5rem] h-5 rounded-b-md bg-gradient-to-b from-[#7d5028] to-[#4a2c15] md:mx-[-1rem]" />
      </Reveal>
    </section>
  );
}
