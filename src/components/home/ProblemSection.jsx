import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EASE_OUT, Reveal } from '@/components/motion/primitives.jsx';
import { cn } from '@/lib/utils';
import { Chalk, Paper, Tape, inView } from './paper.jsx';

/*
 * "El caos administrativo": un pizarrón con los papeles del día a día pegados.
 * Las escenas (nombres, horas, mensajes) son de ejemplo.
 */
/* 1. Sobrecarga docente: la agenda de un domingo a la noche */
const todo = ['Corregir 28 pruebas', 'Pasar notas a la planilla', 'Completar asistencia', 'Contestar a las familias', 'Planificar el lunes'];

function AgendaScene() {
  return (
    <div className="relative mx-auto h-[340px] w-full max-w-[300px]">
      <Paper from={[-60, -80, -18]} rotate={-3} className="absolute inset-x-2 top-2 rounded-[5px] bg-[#fffdf8]">
        <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />
        <div className="flex items-end justify-between rounded-t-[5px] bg-brand px-5 pb-2.5 pt-5 text-white">
          <span className="text-lg font-bold">Domingo</span>
          <span className="text-lg font-bold tabular-nums">22:47</span>
        </div>
        <ul className="bg-[linear-gradient(transparent_41px,rgba(6,114,214,0.18)_41px)] bg-[length:100%_42px] px-5 pb-4">
          {todo.map((t, i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={inView}
              transition={{ delay: 0.5 + i * 0.18, duration: 0.4 }}
              className="flex h-[42px] items-end gap-3 pb-1 font-hand text-2xl font-bold leading-none text-[#22408f]"
            >
              <span className="mb-0.5 h-4 w-4 shrink-0 rounded-[3px] border-2 border-zinc-400" />
              {t}
            </motion.li>
          ))}
        </ul>
      </Paper>
      <Paper from={[80, 60, 30]} rotate={6} delay={0.9} className="absolute -bottom-5 -right-1 z-10 w-36 bg-[#ffe27a] px-3 py-3 font-hand text-xl font-bold leading-[1.05]">
        ¡Falta la firma de Tomás!
      </Paper>
    </div>
  );
}

/* 2. Herramientas aisladas: el mismo alumno, tres datos distintos */
function SourcesScene() {
  return (
    <div className="relative mx-auto h-[340px] w-full max-w-[320px]">
      <Paper from={[-50, -90, -20]} rotate={-5} delay={0.1} className="absolute left-0 top-2 w-[230px] overflow-hidden rounded-[5px] bg-white">
        <div className="bg-[#1d7a46] px-3 py-1.5 text-xs font-bold text-white">notas_FINAL_v3.xlsx</div>
        <div className="grid grid-cols-[1fr_3.5rem] text-sm [&>*]:border-b [&>*]:border-r [&>*]:border-zinc-200 [&>*]:px-3 [&>*]:py-1.5">
          <span className="bg-zinc-100 font-bold">Alumno</span><span className="bg-zinc-100 font-bold">Nota</span>
          <span>Sofía M.</span><span className="text-lg font-bold leading-5 text-brand">9</span>
        </div>
      </Paper>
      <Paper from={[90, -40, 22]} rotate={4} delay={0.3} className="absolute right-0 top-[104px] z-10 w-[215px] rounded-[5px] bg-[#fffdf8] bg-[linear-gradient(transparent_31px,rgba(6,114,214,0.2)_31px)] bg-[length:100%_32px] px-4 pb-2">
        <Tape className="-top-3 right-6 rotate-6" />
        <p className="flex h-8 items-end pb-0.5 text-sm font-bold">Cuaderno de la docente</p>
        <p className="flex h-8 items-end justify-between font-hand text-2xl font-bold leading-none text-[#22408f]">
          Sofía M. <span className="text-brand">8</span>
        </p>
      </Paper>
      <Paper from={[-40, 90, -14]} rotate={-2} delay={0.5} className="absolute bottom-1 left-2 z-20 w-[230px] overflow-hidden rounded-[5px] bg-zinc-200">
        <div className="flex items-center justify-between bg-zinc-500 px-3 py-1.5 text-xs font-bold text-white">
          Sistema anterior <span>×</span>
        </div>
        <div className="flex items-center justify-between px-3 py-3 text-sm">
          <span>Sofía M.</span>
          <span className="rounded bg-white px-2 py-0.5 font-bold text-zinc-600">Sin datos</span>
        </div>
      </Paper>
      <motion.span
        initial={{ opacity: 0, scale: 0.4 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={inView}
        transition={{ delay: 1.1, type: 'spring', stiffness: 200, damping: 10 }}
        className="absolute right-5 top-[196px] z-30 -rotate-6 font-hand text-3xl font-bold text-white"
      >
        ¿cuál es?
      </motion.span>
    </div>
  );
}

/* 3. Desconexión familiar: el grupo de padres */
const chat = [
  { who: 'Mamá de Tomás', text: '¿Mañana hay clases?' },
  { who: 'Papá de Vale', text: 'Creo que sí' },
  { who: 'Mamá de Lucas', text: 'A mí me dijeron que no' },
  { who: 'Papá de Sofi', text: '¿Alguien vio el comunicado?' },
];
const whoColors = ['text-brand', 'text-gov', 'text-emerald-700', 'text-violet-700'];

function ChatScene() {
  return (
    <div className="relative mx-auto h-[340px] w-full max-w-[290px]">
      <Paper from={[70, -80, 18]} rotate={3} delay={0.2} className="absolute inset-x-2 top-0 overflow-hidden rounded-[1.75rem] border-[6px] border-zinc-900 bg-[#ece7e1]">
        <div className="flex items-center justify-between bg-white px-4 py-2.5">
          <span className="text-sm font-bold">Familias 3° A</span>
          <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-bold text-white">147</span>
        </div>
        <div className="space-y-1.5 p-3">
          {chat.map((m, i) => (
            <motion.div
              key={m.text}
              initial={{ opacity: 0, y: 14, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={inView}
              transition={{ delay: 0.7 + i * 0.35, duration: 0.4, ease: EASE_OUT }}
              className="w-fit max-w-[92%] origin-bottom-left rounded-xl rounded-tl-sm bg-white px-3 py-1 shadow-sm"
            >
              <p className={cn('text-[11px] font-bold', whoColors[i])}>{m.who}</p>
              <p className="text-sm leading-snug">{m.text}</p>
            </motion.div>
          ))}
        </div>
      </Paper>
    </div>
  );
}

const problems = [
  { Scene: AgendaScene, title: 'Sobrecarga docente', text: 'Horas perdidas en tareas administrativas repetitivas en lugar de enfocarse en enseñar y acompañar al alumno.' },
  { Scene: SourcesScene, title: 'Herramientas aisladas', text: 'Múltiples plataformas que no se hablan entre sí, generando pérdida de datos y dificultando la toma de decisiones.' },
  { Scene: ChatScene, title: 'Desconexión familiar', text: 'Comunicación informal e ineficiente que genera malentendidos y aleja a los tutores del proceso educativo.' },
];

export function ProblemSection() {
  return (
    <section className="px-3 py-12 md:px-6 md:py-20">
      <Reveal y={60} blur={false} className="mx-auto max-w-[1400px]">
        {/* Marco de madera */}
        <div className="rounded-[1.75rem] bg-gradient-to-b from-[#a9743f] to-[#7d5028] p-2.5 shadow-[0_40px_90px_-35px_rgba(50,25,5,0.65)] md:rounded-[2.25rem] md:p-4">
          {/* Pizarrón */}
          <div className="relative overflow-hidden rounded-[1.25rem] bg-[#1f3d31] text-white shadow-[inset_0_0_70px_rgba(0,0,0,0.5)] md:rounded-[1.5rem]">
            {/* Restos de tiza borrada */}
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_45%_30%_at_25%_20%,rgba(255,255,255,0.09),transparent),radial-gradient(ellipse_40%_35%_at_80%_60%,rgba(255,255,255,0.07),transparent),radial-gradient(ellipse_50%_25%_at_40%_90%,rgba(255,255,255,0.06),transparent)]" />
            <div aria-hidden className="absolute inset-0 noise opacity-[0.12] mix-blend-overlay" />

            <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-14 md:px-10 md:pb-20 md:pt-20">
              <div className="mb-14 grid items-end gap-6 lg:mb-20 lg:grid-cols-[1.7fr_1fr] lg:gap-12">
                <h2 className="text-[2.35rem] font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                  El{' '}
                  <span className="relative inline-block">
                    caos
                    <Chalk
                      viewBox="0 0 120 60"
                      d="M92 9C66-3 18 2 7 24c-9 20 28 34 62 31 32-3 52-18 45-34C107 5 70-2 40 8"
                      color="#ff8a86"
                      delay={0.5}
                      duration={1.1}
                      className="absolute -inset-x-[9%] -bottom-[4%] top-[6%] h-[96%] w-[118%]"
                    />
                  </span>{' '}
                  administrativo está frenando la{' '}
                  <span className="relative inline-block">
                    educación.
                    <Chalk viewBox="0 0 300 14" d="M3 9C60 3 120 4 170 7s90 2 127-3" delay={1.3} className="absolute -bottom-[0.1em] left-0 h-[0.14em] w-full" />
                  </span>
                </h2>
                <Reveal delay={0.2}>
                  <p className="text-lg leading-relaxed text-white/85 md:text-xl">
                    Docentes abrumados, sistemas desconectados y familias sin información clara.
                  </p>
                </Reveal>
              </div>

              <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
                {problems.map(({ Scene, title, text }, i) => (
                  <div key={title} className={cn(i === 2 && 'md:col-span-2 lg:col-span-1')}>
                    <div aria-hidden className="mb-8"><Scene /></div>
                    <Reveal delay={0.1} className="mx-auto max-w-md">
                      <h3 className="mb-2.5 text-2xl font-bold tracking-tight">{title}</h3>
                      <p className="leading-relaxed text-white/80">{text}</p>
                    </Reveal>
                  </div>
                ))}
              </div>

              <Reveal className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-dashed border-white/30 pt-8 sm:flex-row sm:items-center lg:mt-20">
                <p className="font-hand text-4xl font-bold leading-none md:text-5xl">Es hora de evolucionar.</p>
                <Link to="/plataforma" className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-bold text-[#1f3d31] transition-transform active:scale-[0.97]">
                  Ver cómo lo resuelve NODOS
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
          </div>

          {/* Repisa: borrador y tizas */}
          <div aria-hidden className="flex h-5 items-end gap-3 px-8 md:h-6 md:px-16">
            <span className="h-4 w-20 rounded-[3px] bg-gradient-to-b from-[#d9b98c] from-45% to-zinc-700 to-45% shadow-md" />
            <span className="ml-auto h-2 w-12 rounded-full bg-white shadow" />
            <span className="h-2 w-9 rounded-full bg-[#ff8a86] shadow" />
            <span className="h-2 w-10 rounded-full bg-[#ffe27a] shadow" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
