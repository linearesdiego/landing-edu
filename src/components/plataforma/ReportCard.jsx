import React from 'react';
import { motion } from 'framer-motion';
import { Counter, Reveal } from '@/components/motion/primitives.jsx';
import { Chalk, Paper, Pencil, inView } from '@/components/home/paper.jsx';

/* El impacto, contado como un boletín de calificaciones */
const stats = [
  { value: '90%', label: 'Ahorro de papel', desc: 'Trámites 100% digitales' },
  { value: '-40%', label: 'Tiempo administrativo', desc: 'Menos horas de carga' },
  { value: 'x3', label: 'Comunicación', desc: 'Más apertura de mensajes' },
  { value: '98%', label: 'Satisfacción', desc: 'De padres y tutores' },
];

export function ReportCard() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="container-custom grid max-w-6xl items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <Paper from={[-80, 60, -10]} rotate={-1.5} className="relative rounded-[6px] bg-[#fffdf8] p-3 md:p-4">
            <div className="border-2 border-[#22408f] px-4 pb-6 pt-5 sm:px-8 sm:pb-8">
              <div className="mb-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b-2 border-[#22408f] pb-4 text-[#22408f]">
                <p className="text-2xl font-bold tracking-tight sm:text-3xl">Boletín de calificaciones</p>
                <p className="text-base font-bold">Alumno: <span className="font-hand text-2xl leading-none">NODOS</span></p>
              </div>
              <dl>
                {stats.map((s, i) => (
                  <div key={s.label} className="flex items-center justify-between gap-4 border-b border-[#22408f]/25 py-3.5 sm:py-4">
                    <dt>
                      <span className="block text-lg font-bold leading-tight sm:text-xl">{s.label}</span>
                      <span className="text-sm text-zinc-600 sm:text-base">{s.desc}</span>
                    </dt>
                    <dd className="relative flex h-14 w-28 shrink-0 items-center justify-center text-3xl font-bold tracking-tight sm:h-16 sm:w-32 sm:text-4xl">
                      <Counter value={s.value} />
                      <Chalk
                        viewBox="0 0 120 60"
                        d="M88 8C62-2 20 3 8 24-4 47 32 57 64 54c33-3 52-19 44-35C101 5 70-1 42 8"
                        color="#E52625"
                        delay={0.9 + i * 0.35}
                        duration={0.7}
                        className="absolute inset-0 h-full w-full"
                      />
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex items-center justify-between gap-4">
                <motion.p
                  initial={{ clipPath: 'inset(-20% 100% -20% 0)' }}
                  whileInView={{ clipPath: 'inset(-20% -5% -20% 0)' }}
                  viewport={inView}
                  transition={{ delay: 2.4, duration: 1 }}
                  className="font-hand text-3xl font-bold leading-none text-brand sm:text-4xl"
                >
                  ¡Excelente! Sigan así.
                </motion.p>
                <svg aria-hidden viewBox="0 0 24 24" className="h-10 w-10 shrink-0 rotate-12 fill-[#ffc93c] stroke-[#d99a00] sm:h-12 sm:w-12"><path strokeLinejoin="round" d="m12 2 3.100 6.300 6.900 1-5 4.900 1.200 6.800L12 17.800 5.800 21 7 14.200 2 9.300l6.900-1Z" /></svg>
              </div>
            </div>
          </Paper>
          <Pencil color="#E52625" className="!absolute -bottom-10 right-4 hidden !h-11 w-72 rotate-[-9deg] sm:flex">{null}</Pencil>
        </div>

        <Reveal className="order-1 lg:order-2">
          <h2 className="text-[2.35rem] font-bold leading-[1.08] tracking-[-0.035em] text-zinc-900 dark:text-white sm:text-5xl md:text-6xl">
            Resultados que se notan desde el primer ciclo lectivo.
          </h2>
        </Reveal>
      </div>
    </section>
  );
}
