import React, { useEffect } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowRight, Check, Landmark } from 'lucide-react';
import { EASE_OUT, Reveal, SplitText } from '@/components/motion/primitives.jsx';
import { Chalk, Paper, Tape, inView } from '@/components/home/paper.jsx';
import { BookingEmbed } from './BookingEmbed.jsx';

/* El pasillo de la escuela: reloj, almanaque para reservar y papeles pegados */

// Datos del evento de Cal.com (demo-nodos-edtech)
const facts = [
  { label: '30 minutos', bg: 'bg-[#ffe27a]', rotate: -4 },
  { label: 'Google Meet', bg: 'bg-[#cfe6fb]', rotate: 3 },
  { label: 'Sin costo y sin compromiso', bg: 'bg-[#cdebd8]', rotate: -2 },
];
const steps = [
  { title: 'Elegí día y horario', text: 'Mirá la disponibilidad real y reservá el momento que te quede cómodo.' },
  { title: 'Contanos sobre tu institución', text: 'Te pedimos algunos datos para llegar con la demo preparada.' },
  { title: 'Recibí la invitación', text: 'Te llega la confirmación con el link de Google Meet.' },
];
const topics = ['Aula virtual', 'App móvil', 'Inscripción en línea', 'Gestión administrativa', 'Chatbot con IA'];

/* Reloj de pared: la aguja recorre media hora y la pinta de rojo */
const point = (deg, r) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${160 + Math.cos(a) * r} ${160 + Math.sin(a) * r}`;
};

function HalfHourClock() {
  const reduce = useReducedMotion();
  const angle = useMotionValue(reduce ? 180 : 0);
  const wedge = useTransform(angle, (v) => `M160 160L160 48A112 112 0 0 1 ${point(v, 112)}Z`);
  const minuteHand = useTransform(angle, (v) => `M${point(v + 180, 16)}L${point(v, 96)}`);
  useEffect(() => {
    if (reduce) return undefined;
    const c = animate(angle, 180, { duration: 2.2, delay: 0.9, ease: [0.45, 0, 0.2, 1] });
    return () => c.stop();
  }, [angle, reduce]);
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 320 320"
      initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 90, damping: 12, delay: 0.2 }}
      className="mx-auto w-[min(72vw,20rem)] overflow-visible drop-shadow-[0_35px_30px_rgba(60,30,10,0.45)] lg:w-full lg:max-w-[25rem]"
    >
      <circle cx="160" cy="160" r="156" fill="#7d5028" /><circle cx="160" cy="160" r="149" fill="#b98247" /><circle cx="160" cy="160" r="133" fill="#fffdf8" />
      {/* Media hora */}
      <motion.path d={wedge} fill="#E52625" />
      {Array.from({ length: 60 }, (_, i) => (
        <path key={i} d={i % 5 ? 'M160 33v6' : 'M160 33v13'} stroke="#27272a" strokeWidth={i % 5 ? 2 : 5} transform={`rotate(${i * 6} 160 160)`} />
      ))}
      {[[12, 160, 76], [3, 259, 171], [6, 160, 268], [9, 61, 171]].map(([n, x, y]) => <text key={n} x={x} y={y} textAnchor="middle" fontSize="32" fontWeight="700" fill="#18181b">{n}</text>)}
      <text x="212" y="152" textAnchor="middle" fontSize="50" fontWeight="700" fill="#fff" letterSpacing="-2">30</text>
      <text x="212" y="178" textAnchor="middle" fontSize="23" fontWeight="700" fill="#fff">min</text>
      <path d="M160 160V108" stroke="#18181b" strokeWidth="10" strokeLinecap="round" transform="rotate(-60 160 160)" />
      <motion.path d={minuteHand} stroke="#18181b" strokeWidth="6" strokeLinecap="round" />
      <circle cx="160" cy="160" r="10" fill="#18181b" /><circle cx="160" cy="160" r="4" fill="#E52625" />
      <path d="M62 78A128 128 0 0 1 150 33" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.55" fill="none" />
    </motion.svg>
  );
}

function Steps() {
  return (
    <ol className="space-y-5">
      {steps.map((s, i) => (
        <li key={s.title}>
          <Paper from={[-90, 0, -10]} rotate={[-1.5, 1.2, -0.8][i]} delay={i * 0.15} className="relative flex gap-4 rounded-[5px] bg-[#fffdf8] px-5 py-5">
            <Tape className={['-top-3 left-10 -rotate-3', '-top-3 right-8 rotate-3', '-top-3 left-1/2 -rotate-1'][i]} />
            <span aria-hidden className="font-hand text-6xl font-bold leading-[0.75] text-brand">{i + 1}</span>
            <div>
              <h3 className="mb-1 text-lg font-bold leading-tight">{s.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-700 md:text-base">{s.text}</p>
            </div>
          </Paper>
        </li>
      ))}
    </ol>
  );
}

function Topics() {
  return (
    <Paper from={[-60, 60, 10]} rotate={1} className="relative rounded-[5px] bg-[#fffdf8] bg-[linear-gradient(transparent_43px,rgba(6,114,214,0.18)_43px)] bg-[length:100%_44px] px-6 pb-5">
      <span aria-hidden className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff8a86,#E52625_45%,#861818)] shadow-[0_4px_5px_rgba(0,0,0,0.4)]" />
      <h3 className="flex h-11 items-end pb-1.5 text-lg font-bold">Lo que vas a ver</h3>
      <ul>
        {topics.map((t, i) => (
          <motion.li key={t} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={inView} transition={{ delay: 0.3 + i * 0.14, duration: 0.4 }} className="flex h-11 items-end gap-2.5 pb-1 font-hand text-2xl font-bold leading-none text-[#22408f]">
            <Check aria-hidden strokeWidth={3.5} className="h-5 w-5 text-brand" /> {t}
          </motion.li>
        ))}
      </ul>
    </Paper>
  );
}

/* Almanaque de pared: las hojas son el calendario real de Cal.com */
function WallCalendar({ onBooked }) {
  return (
    <div className="relative pt-5">
      <div className="overflow-clip rounded-[14px] bg-[#fffdf8] shadow-[0_50px_80px_-35px_rgba(60,30,10,0.75)] ring-1 ring-black/5 dark:bg-[#1c1a21] dark:ring-white/15">
        <div className="bg-brand px-5 pb-5 pt-9 text-white md:px-8">
          <h2 className="text-2xl font-bold leading-tight tracking-tight md:text-3xl">Reservá tu demo</h2>
          <p className="text-base font-bold text-white/95">30 min por Google Meet</p>
        </div>
        <BookingEmbed onBooked={onBooked} />
      </div>
      {/* Hojas de abajo */}
      <div aria-hidden className="mx-3 h-2 rounded-b-[12px] bg-[#e9e2d6] shadow-md dark:bg-[#2b2832]" /><div aria-hidden className="mx-6 h-2 rounded-b-[12px] bg-[#d9d0c1] shadow-md dark:bg-[#38343f]" />
      {/* Espiral */}
      <div aria-hidden className="absolute inset-x-6 top-0 flex justify-between md:inset-x-10">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className={`relative h-10 w-2.5 rounded-full bg-gradient-to-r from-zinc-500 via-zinc-100 to-zinc-500 shadow-md ${i % 2 ? 'hidden sm:block' : ''}`} />
        ))}
      </div>
    </div>
  );
}

function MinistryCard({ onClick }) {
  return (
    <Reveal y={40}>
      <button
        type="button"
        onClick={onClick}
        className="group relative w-full overflow-hidden rounded-[8px] bg-[#0663ba] bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:28px_28px] px-6 py-6 text-left text-white shadow-[0_28px_45px_-22px_rgba(2,40,90,0.9)] transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-gov"
      >
        <Landmark aria-hidden className="mb-3 h-8 w-8 text-[#ffe27a]" />
        <span className="mb-1.5 block text-xl font-bold leading-tight">¿Representás a un Ministerio?</span>
        <span className="mb-4 block leading-relaxed text-white/90">Contanos sobre tu jurisdicción y te contacta nuestro equipo de gestión pública.</span>
        <span className="inline-flex items-center gap-2 font-bold">Contactar equipo B2G <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
      </button>
    </Reveal>
  );
}

export function Hallway({ onBooked, onMinistry }) {
  return (
    <section className="relative overflow-hidden bg-[#f8eed9] dark:bg-[#16141c]">
      {/* Friso pintado, como en los pasillos de las escuelas */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 top-[40rem] border-t-[14px] border-brand bg-[#9fcbb2] dark:bg-[#17352b] md:top-[46rem] lg:top-[41rem]">
        <div className="h-2 bg-[#fffdf8] dark:bg-white/20" />
      </div>
      <div aria-hidden className="noise absolute inset-0 opacity-[0.12] mix-blend-multiply" />

      <div className="container-custom relative max-w-7xl pb-16 pt-28 md:pb-24 md:pt-36">
        <div className="grid items-center gap-8 lg:min-h-[29rem] lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <SplitText
              animateOnMount
              delay={0.1}
              as="h1"
              segments={[{ text: 'Conocé NODOS' }, { br: true }, { text: 'en 30 minutos.', className: 'text-brand dark:text-[#ff5a56]' }]}
              className="text-[2.7rem] font-bold leading-[1.04] tracking-[-0.045em] text-zinc-900 dark:text-white sm:text-7xl xl:text-[5.75rem]"
            />
            <Chalk viewBox="0 0 400 14" d="M3 9C80 2 180 4 240 7s110 1 157-4" color="#E52625" width={4} delay={0.9} className="mx-auto mb-6 mt-1 h-3 w-64 lg:mx-0 lg:w-[27rem]" />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: EASE_OUT }}
              className="mx-auto max-w-xl text-lg leading-relaxed text-zinc-800 dark:text-zinc-100 md:text-xl lg:mx-0"
            >
              Conocemos tu institución y te mostramos en vivo cómo NODOS puede ayudarte a simplificar su día a día.
            </motion.p>
            <ul className="relative mt-8 flex flex-wrap justify-center gap-3.5 lg:justify-start">
              {facts.map((f, i) => (
                <li key={f.label}>
                  <Paper from={[0, -50, f.rotate * 5]} rotate={f.rotate} delay={0.5 + i * 0.15} className={`px-4 py-3 font-hand text-2xl font-bold leading-none ${f.bg}`}>{f.label}</Paper>
                </li>
              ))}
            </ul>
          </div>
          <HalfHourClock />
        </div>

        <div id="agendar" className="mt-14 grid scroll-mt-24 gap-8 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <Reveal y={60} blur={false} className="lg:order-2 lg:col-span-8"><WallCalendar onBooked={onBooked} /></Reveal>
          <div className="space-y-7 pt-5 lg:order-1 lg:col-span-4">
            <Steps />
            <Topics />
            <MinistryCard onClick={onMinistry} />
          </div>
        </div>
      </div>
    </section>
  );
}
