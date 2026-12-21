import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BookOpen, CreditCard, LayoutDashboard, Users } from 'lucide-react';
import { Reveal } from '@/components/motion/primitives.jsx';
import { ARANA, Chalk, Paper, Tape, inView } from '@/components/home/paper.jsx';
import { cn } from '@/lib/utils';

/* Por qué NODOS: cada diferencial es un útil escolar */

function Feature({ title, text, className, children }) {
  return (
    <div className={className}>
      <div aria-hidden className="mb-7 flex h-[250px] items-center justify-center">{children}</div>
      <Reveal className="max-w-md">
        <h3 className="mb-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">{title}</h3>
        <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">{text}</p>
      </Reveal>
    </div>
  );
}

/* Marca blanca: el mismo cuaderno, forrado con los colores de cada institución */
const covers = [
  { color: '#E52625', name: 'Colegio San Martín' },
  { color: '#0672D6', name: 'Escuela N° 12' },
  { color: '#1f7a4d', name: 'Instituto del Valle' },
  { color: '#8a4fbf', name: 'Tu institución' },
];

function Notebook() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % covers.length), 2400);
    return () => clearInterval(id);
  }, [reduce]);
  const c = covers[i];
  return (
    <Paper from={[-60, 40, -20]} rotate={-5} className="relative h-[235px] w-[185px] overflow-hidden rounded-l-[4px] rounded-r-[14px]">
      <motion.div animate={{ backgroundColor: c.color }} transition={{ duration: 0.6 }} className="absolute inset-0" />
      <div style={{ backgroundImage: ARANA }} className="absolute inset-0 opacity-40" />
      <div className="absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/45 to-black/15" />
      <div className="absolute left-9 right-4 top-12 rounded-[5px] bg-[#fffdf8] p-1.5 shadow-md">
        <div className="flex h-[74px] items-center justify-center overflow-hidden rounded-[3px] border-2 border-zinc-300 px-2 text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={c.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }} className="font-hand text-2xl font-bold leading-[0.95] text-[#22408f]">
              {c.name}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </Paper>
  );
}

function AskNote() {
  return (
    <div className="relative h-[230px] w-[270px]">
      <Paper from={[-40, -60, -18]} rotate={-4} className="absolute left-0 top-2 w-44 bg-[#ffe27a] px-4 pb-6 pt-5 font-hand text-[1.7rem] font-bold leading-none">
        <Tape className="-top-3 left-12 -rotate-3" />
        ¿A qué hora es el acto?
      </Paper>
      <Paper from={[60, 60, 18]} rotate={3} delay={0.5} className="absolute bottom-1 right-0 z-10 w-48 bg-[#cdebd8] px-4 pb-5 pt-4 font-hand text-[1.7rem] font-bold leading-none text-[#14603b]">
        El viernes a las 10, en el patio.
      </Paper>
    </div>
  );
}

function Phone() {
  const items = [['Nota nueva', 'Lengua: 9', 'bg-brand'], ['Comunicado', 'Salida al museo', 'bg-gov'], ['Asistencia', 'Presente hoy', 'bg-[#1f7a4d]']];
  return (
    <Paper from={[60, 50, 20]} rotate={5} className="w-[170px] rounded-[1.75rem] border-[6px] border-zinc-900 bg-[#f1f3f6] p-2.5 pb-5">
      <span className="mx-auto mb-3 block h-1.5 w-10 rounded-full bg-zinc-300" />
      <div className="space-y-2">
        {items.map(([t, d, bg], i) => (
          <motion.div key={t} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={inView} transition={{ delay: 0.5 + i * 0.25, duration: 0.4 }} className="flex items-center gap-2.5 rounded-xl bg-white p-2 shadow-sm">
            <span className={cn('h-8 w-1.5 rounded-full', bg)} />
            <span><span className="block text-xs font-bold">{t}</span><span className="text-xs text-zinc-600">{d}</span></span>
          </motion.div>
        ))}
      </div>
    </Paper>
  );
}

function GraphSheet() {
  return (
    <Paper from={[0, 70, -12]} rotate={-3} className="relative h-[205px] w-[280px] rounded-[4px] bg-white bg-[linear-gradient(rgba(6,114,214,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(6,114,214,0.18)_1px,transparent_1px)] bg-[length:16px_16px]">
      <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
      <svg viewBox="0 0 280 205" className="absolute inset-0 h-full w-full" fill="none"><path d="M34 22v152h224" stroke="#3f3f46" strokeWidth="2.500" strokeLinecap="round" /></svg>
      <Chalk viewBox="0 0 280 205" d="M36 158c22-6 30-30 52-28s30 18 52-6 26-30 48-30 30-40 56-52" color="#E52625" width={4} delay={0.5} duration={1.600} className="absolute inset-0 h-full w-full" />
      <motion.span initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={inView} transition={{ delay: 2, type: 'spring', stiffness: 220, damping: 10 }} className="absolute right-3 top-2 font-hand text-2xl font-bold text-[#22408f]">¡mejora!</motion.span>
    </Paper>
  );
}

function ClippedPapers() {
  const papers = [[BookOpen, '#E52625', -9], [Users, '#0672D6', 5], [LayoutDashboard, '#1f7a4d', -3], [CreditCard, '#8a4fbf', 3]];
  return (
    <div className="relative h-[230px] w-[230px]">
      {papers.map(([Icon, color, rotate], i) => (
        <Paper key={color} from={[(i % 2 ? 1 : -1) * 160, i * 30 - 60, rotate * 5]} rotate={rotate} delay={i * 0.18} className="absolute inset-x-7 bottom-1 top-6 rounded-[4px] border-t-[14px] bg-[#fffdf8] p-5">
          <span style={{ backgroundColor: color }} className="absolute inset-x-0 -top-[14px] h-[14px] rounded-t-[4px]" />
          <Icon className="mb-4 h-8 w-8" style={{ color }} />
          <span className="mb-2 block h-1.5 w-full rounded-full bg-zinc-200" /><span className="mb-2 block h-1.5 w-4/5 rounded-full bg-zinc-200" /><span className="block h-1.5 w-3/5 rounded-full bg-zinc-200" />
        </Paper>
      ))}
      {/* Clip */}
      <motion.svg initial={{ opacity: 0, y: -50 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ delay: 0.95, type: 'spring', stiffness: 200, damping: 14 }} viewBox="0 0 30 80" className="absolute left-1/2 top-0 z-20 h-20 w-8 -translate-x-1/2 drop-shadow-md" fill="none">
        <path d="M8 24v36a7 7 0 0 0 14 0V16a10 10 0 0 0-20 0v40" stroke="#71717a" strokeWidth="3.500" strokeLinecap="round" />
      </motion.svg>
    </div>
  );
}

/* Todos los niveles: la regla con la que se mide cuánto creciste */
const levels = ['Nivel Inicial', 'Primaria', 'Secundaria', 'Terciario / Universitario'];

function Ruler() {
  return (
    <Reveal y={50} blur={false} className="mt-20 md:mt-28">
      <div className="mb-7 grid items-end gap-3 md:grid-cols-2">
        <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white md:text-3xl">Crece con cada alumno</h3>
        <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">Una misma plataforma para todos los niveles, desde la salita hasta el título.</p>
      </div>
      <div className="relative flex flex-col overflow-hidden rounded-[8px] bg-[#f2c879] bg-[repeating-linear-gradient(1deg,rgba(140,85,20,0.12)_0_2px,transparent_2px_9px)] text-zinc-900 shadow-[0_28px_45px_-22px_rgba(70,40,5,0.8)] md:flex-row">
        <div aria-hidden className="absolute inset-y-0 left-0 w-8 bg-[repeating-linear-gradient(#5a3a12_0_2px,transparent_2px_14px)] [mask-image:linear-gradient(90deg,#000_45%,transparent_45%)] md:inset-x-0 md:inset-y-auto md:top-0 md:h-9 md:w-auto md:bg-[repeating-linear-gradient(90deg,#5a3a12_0_2px,transparent_2px_14px)] md:[mask-image:linear-gradient(#000_45%,transparent_45%)]" />
        {levels.map((l, i) => (
          <motion.div
            key={l}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ delay: 0.25 + i * 0.2, duration: 0.5 }}
            className={cn('relative flex flex-1 items-center gap-4 border-[#5a3a12] px-5 py-4 pl-12 md:flex-col md:items-start md:gap-1 md:px-6 md:pb-6 md:pl-6 md:pt-12', i > 0 && 'border-t-2 md:border-l-2 md:border-t-0')}
          >
            <span aria-hidden className="text-4xl font-bold leading-none text-brand">{i + 1}</span>
            <span className="text-lg font-bold leading-tight md:text-xl">{l}</span>
          </motion.div>
        ))}
      </div>
    </Reveal>
  );
}

export function Supplies() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="container-custom max-w-6xl">
        <Reveal className="mb-14 md:mb-20">
          <h2 className="max-w-3xl text-[2.35rem] font-bold leading-[1.08] tracking-[-0.035em] text-zinc-900 dark:text-white sm:text-5xl md:text-6xl">
            Diseñada para la realidad de{' '}
            <span className="relative inline-block text-brand dark:text-[#ff5a56]">
              tu institución.
              <Chalk viewBox="0 0 300 14" d="M3 9C60 3 120 4 170 7s90 2 127-3" color="#E52625" delay={0.6} className="absolute -bottom-[0.08em] left-0 h-[0.14em] w-full" />
            </span>
          </h2>
        </Reveal>
        <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-6">
          <Feature className="lg:col-span-3" title="Marca blanca" text="La plataforma y la app llevan la identidad visual de tu institución o de tu gobierno, no la nuestra."><Notebook /></Feature>
          <Feature className="lg:col-span-3" title="Todo integrado, nada suelto" text="Académico, comunidad, gestión directiva y finanzas comparten la misma información. Sin planillas ni plataformas sueltas."><ClippedPapers /></Feature>
          <Feature className="lg:col-span-2" title="IA integrada" text="Chatbot educativo y de asistencia que responde consultas frecuentes 24/7."><AskNote /></Feature>
          <Feature className="lg:col-span-2" title="App nativa" text="Familias y alumnos conectados en tiempo real desde el celular."><Phone /></Feature>
          <Feature className="sm:col-span-2 lg:col-span-2" title="Datos en tiempo real" text="Indicadores (BI) para tomar decisiones estratégicas con información confiable."><GraphSheet /></Feature>
        </div>
        <Ruler />
      </div>
    </section>
  );
}
