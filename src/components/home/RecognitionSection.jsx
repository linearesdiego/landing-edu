import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen, Bot, CalendarCheck, CheckCircle2, LayoutDashboard, MessageSquare, ShieldCheck, Smartphone,
} from 'lucide-react';
import { Marquee, Reveal } from '@/components/motion/primitives.jsx';
import { Chalk, Pencil, inView } from './paper.jsx';

/* Mismos premios y textos que en Nosotros */
const awards = [
  {
    title: 'Emprendedor Argentino 2025',
    highlight: '2do Puesto',
    text: 'Concurso de Crecimiento y Expansión, otorgado por el Gobierno de San Juan.',
    rosette: ['#6cb4e4', '#ffffff', '#6cb4e4'], // escarapela
    ribbon: '#6cb4e4',
    rotate: -2,
  },
  {
    title: 'Premio Excelencia 2024 y 2025',
    highlight: 'Impacto tecnológico',
    text: 'Reconocidos en la Competencia Nacional de Equipos de Innovación.',
    rosette: ['#B21D1D', '#E52625', '#ffe27a'],
    ribbon: '#B21D1D',
    rotate: 2,
  },
];

const pencils = [
  { icon: BookOpen, label: 'Gestión académica', color: '#E52625' },
  { icon: Smartphone, label: 'App para familias', color: '#0672D6' },
  { icon: Bot, label: 'Chatbot con IA', color: '#1f7a4d' },
  { icon: LayoutDashboard, label: 'Dashboards directivos', color: '#8a4fbf' },
  { icon: CheckCircle2, label: 'Libretas digitales', color: '#ffc93c', dark: true },
  { icon: MessageSquare, label: 'Comunicación oficial', color: '#c2410c' },
  { icon: CalendarCheck, label: 'Asistencia en tiempo real', color: '#0f766e' },
  { icon: ShieldCheck, label: 'Inscripciones online', color: '#be185d' },
];

function Rosette({ colors, ribbon }) {
  const [outer, mid, center] = colors;
  const petals = Array.from({ length: 16 }, (_, i) => (i * 360) / 16);
  return (
    <svg aria-hidden viewBox="0 0 100 140" className="h-28 w-20 drop-shadow-[0_8px_6px_rgba(0,0,0,0.35)]">
      <path d="M34 70 24 136l14-9 10 11 4-60Z" fill={ribbon} />
      <path d="M66 70l10 66-14-9-10 11-4-60Z" fill={ribbon} />
      <path d="M50 78l2 60-4 0Z" fill="#000" opacity="0.15" />
      {petals.map((a) => (
        <ellipse key={a} cx="50" cy="13" rx="9" ry="11" fill={outer} stroke="#000" strokeOpacity="0.12" transform={`rotate(${a} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="34" fill={outer} />
      <circle cx="50" cy="50" r="27" fill={mid} stroke="#000" strokeOpacity="0.12" />
      <circle cx="50" cy="50" r="16" fill={center} stroke="#000" strokeOpacity="0.12" />
    </svg>
  );
}

/* Cuadro colgado de un clavo: entra balanceándose */
function Diploma({ award, delay }) {
  return (
    <div className="relative pt-16">
      <span aria-hidden className="absolute left-1/2 top-0 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#8d8d96_60%,#52525b)] shadow-[0_3px_4px_rgba(0,0,0,0.4)]" />
      <motion.div
        initial={{ opacity: 0, rotate: award.rotate * -6 }}
        whileInView={{ opacity: 1, rotate: award.rotate }}
        viewport={inView}
        transition={{ type: 'spring', stiffness: 45, damping: 5, delay, opacity: { duration: 0.3, delay } }}
        whileHover={{ rotate: -award.rotate, transition: { type: 'spring', stiffness: 60, damping: 5 } }}
        style={{ originX: 0.5, originY: '-58px' }}
        className="relative h-full"
      >
        <svg aria-hidden viewBox="0 0 200 60" preserveAspectRatio="none" className="absolute inset-x-[15%] -top-[58px] h-[60px] w-[70%] text-zinc-500 dark:text-zinc-400">
          <path d="M0 60 100 0 200 60" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="h-full rounded-[6px] bg-gradient-to-br from-[#b98247] via-[#8f5d2c] to-[#6b4219] p-3 shadow-[0_35px_60px_-25px_rgba(45,22,4,0.8)]">
          <div className="relative h-full overflow-hidden bg-[#fffdf8] p-3 text-zinc-900 shadow-[inset_0_2px_10px_rgba(0,0,0,0.35)]">
            {/* Reflejo del vidrio, por detrás del texto */}
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(115deg,rgba(214,190,150,0.16)_38%,transparent_38.5%_46%,rgba(214,190,150,0.16)_46.5%)]" />
            <div className="relative flex h-full flex-col items-center border-4 border-double border-[#b98247]/70 px-5 pb-7 pt-6 text-center">
              <Rosette colors={award.rosette} ribbon={award.ribbon} />
              <h3 className="mb-2 mt-4 text-xl font-bold leading-tight tracking-tight md:text-2xl">{award.title}</h3>
              <p className="mb-2 font-hand text-3xl font-bold leading-none text-brand">{award.highlight}</p>
              <p className="max-w-[17rem] text-sm leading-relaxed text-zinc-700 md:text-base">{award.text}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function RecognitionSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="container-custom mb-16 grid max-w-6xl items-center gap-12 md:mb-24 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
        <Reveal>
          <h2 className="max-w-xl text-[2.35rem] font-bold leading-[1.08] tracking-[-0.035em] text-zinc-900 dark:text-white sm:text-5xl">
            Reconocidos por la{' '}
            <span className="relative inline-block text-brand dark:text-[#ff5a56]">
              excelencia
              <Chalk viewBox="0 0 300 14" d="M3 9C60 3 120 4 170 7s90 2 127-3" color="#E52625" delay={0.6} className="absolute -bottom-[0.08em] left-0 h-[0.14em] w-full" />
            </span>{' '}
            e innovación tecnológica
          </h2>
        </Reveal>
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
          {awards.map((a, i) => <Diploma key={a.title} award={a} delay={i * 0.2} />)}
        </div>
      </div>

      <div className="space-y-2">
        {[{ list: pencils, duration: 60 }, { list: [...pencils.slice(4), ...pencils.slice(0, 4)], duration: 75, reverse: true }].map(({ list, ...row }) => (
          <Marquee key={row.duration} {...row} className="pb-5 pt-1">
            {list.map(({ icon: Icon, label, color, dark }) => (
              <Pencil key={label} color={color} dark={dark} className="mr-2">
                <Icon aria-hidden className="h-5 w-5" /> {label}
              </Pencil>
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
