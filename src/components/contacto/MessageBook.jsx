import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Mail } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm.jsx';
import { Reveal } from '@/components/motion/primitives.jsx';
import { ARANA, Chalk, Paper, inView } from '@/components/home/paper.jsx';

/* El formulario es un cuaderno de comunicaciones: rojo para escuelas, azul para gobierno */
export function MessageBook({ segment, onAgenda }) {
  const [current, setCurrent] = useState(segment);
  const gov = current === 'b2g';

  return (
    <section id="mensaje" className="relative scroll-mt-16 overflow-hidden py-16 md:py-24">
      <div className="container-custom grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <h2 className="mb-5 text-[2.35rem] font-bold leading-[1.08] tracking-[-0.035em] text-zinc-900 dark:text-white sm:text-5xl">
              Dejanos tu mensaje y{' '}
              <span className="relative inline-block text-brand dark:text-[#ff5a56]">
                te contactamos.
                <Chalk viewBox="0 0 300 14" d="M3 9C60 3 120 4 170 7s90 2 127-3" color="#E52625" delay={0.6} className="absolute -bottom-[0.08em] left-0 h-[0.14em] w-full" />
              </span>
            </h2>
            <p className="mb-10 text-base leading-relaxed text-zinc-700 dark:text-zinc-300 md:text-lg">
              Si todavía no querés agendar, contanos qué necesita tu institución o tu jurisdicción.
            </p>

            {/* Sobre con estampilla */}
            <a href="mailto:hola@e-nodos.com" className="group block max-w-sm focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand">
              <Paper from={[-100, 20, -12]} rotate={-2.5} className="relative aspect-[1.62] rounded-[5px] bg-[#fffdf8] p-3 [background-clip:padding-box]">
                <span aria-hidden className="absolute inset-0 rounded-[5px] bg-[repeating-linear-gradient(135deg,#E52625_0_14px,transparent_14px_28px,#0672D6_28px_42px,transparent_42px_56px)]" />
                <span className="relative flex h-full flex-col justify-end rounded-[2px] bg-[#fffdf8] p-5">
                  <svg aria-hidden viewBox="0 0 70 80" className="absolute right-4 top-4 w-[4.2rem] rotate-3 drop-shadow">
                    <path d="M2 2h66v76H2z" fill="#fff" stroke="#c9c2b5" strokeWidth="3" strokeDasharray="1 5" strokeLinecap="round" /><path d="M8 8h54v64H8z" fill="#E52625" />
                    <path d="M16 46 35 30l19 16Z" fill="#fff" /><path d="M20 46h30v17H20z" fill="#fffdf8" /><path d="M31 52h8v11h-8z" fill="#0672D6" /><path d="M35 30V17h11v7H35" fill="#8cc5ee" />
                  </svg>
                  <svg aria-hidden viewBox="0 0 90 60" className="absolute right-14 top-9 w-24 text-zinc-500 opacity-60"><g fill="none" stroke="currentColor" strokeWidth="2"><circle cx="26" cy="30" r="22" /><path d="M48 18c10-5 18 5 28 0s10-3 12-3M48 30c10-5 18 5 28 0s10-3 12-3M48 42c10-5 18 5 28 0s10-3 12-3" /></g></svg>
                  <span className="mb-1 flex items-center gap-2 text-base font-bold text-zinc-600"><Mail aria-hidden className="h-4 w-4" /> Email</span>
                  <span className="text-xl font-bold tracking-tight text-zinc-900 group-hover:underline">hola@e-nodos.com</span>
                </span>
              </Paper>
            </a>

            <button type="button" onClick={onAgenda} className="mt-9 flex items-center gap-3 text-left font-bold text-zinc-900 underline decoration-brand decoration-2 underline-offset-[6px] hover:text-brand dark:text-white dark:hover:text-[#ff5a56]">
              <CalendarDays aria-hidden className="h-6 w-6 shrink-0 text-brand" /> ¿Mejor una llamada? Reservá la demo
            </button>
          </Reveal>
        </div>

        <Reveal y={60} blur={false} className="lg:col-span-8">
          <motion.div
            initial={false}
            animate={{ backgroundColor: gov ? '#0663ba' : '#E52625' }}
            transition={{ duration: 0.5 }}
            className="relative rounded-l-lg rounded-r-[1.5rem] py-3 pl-7 pr-3 shadow-[0_50px_90px_-40px_rgba(60,15,10,0.8)] sm:py-4 sm:pl-12 sm:pr-4"
          >
            <div aria-hidden style={{ backgroundImage: ARANA }} className="absolute inset-0 rounded-r-[1.5rem] opacity-40" />
            <div aria-hidden className="absolute inset-y-0 left-0 w-4 rounded-l-lg bg-gradient-to-r from-black/45 to-black/15 sm:w-7" />
            {/* "on-paper": los campos usan siempre los colores claros, también en modo oscuro */}
            <div className="on-paper relative rounded-r-[1rem] rounded-l-[3px] bg-[#fffdf8] px-5 pb-8 pt-7 text-zinc-900 shadow-[inset_14px_0_22px_-14px_rgba(0,0,0,0.35)] sm:px-10 sm:pb-10 sm:pt-9">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b-2 border-zinc-900 pb-4">
                <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Cuaderno de comunicaciones</h3>
                <motion.p initial={{ clipPath: 'inset(-20% 100% -20% 0)' }} whileInView={{ clipPath: 'inset(-20% -5% -20% 0)' }} viewport={inView} transition={{ delay: 0.5, duration: 1 }} className="font-hand text-3xl font-bold leading-none text-[#22408f]">
                  Para: Equipo NODOS
                </motion.p>
              </div>
              <ContactForm defaultSegment={segment} onSegmentChange={setCurrent} />
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
