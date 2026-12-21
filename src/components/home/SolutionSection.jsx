import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, Bot, Check, ClipboardCheck, Smartphone } from 'lucide-react';
import { EASE_OUT, Reveal } from '@/components/motion/primitives.jsx';
import { GlassButton } from '@/components/motion/ui.jsx';
import { cn } from '@/lib/utils';
import { Chalk, Paper, StillContext, Tape } from './paper.jsx';

/*
 * La respuesta al pizarrón: los mismos papeles, en orden, dentro de una carpeta
 * con separadores. Nombres, fechas y mensajes son de ejemplo.
 */
const AUTOPLAY_MS = 7000;

/* ---------------------------------------------------------------- Escenas */

/* Del domingo 22:47 al lunes con todo hecho */
const done = ['Notas cargadas', 'Asistencia completa', 'Libretas publicadas', 'Semana planificada'];

function AcademicScene() {
  return (
    <div className="relative mx-auto h-[330px] w-full max-w-[290px]">
      <Paper from={[0, -40, -6]} rotate={-2} className="absolute inset-x-2 top-3 rounded-[5px] bg-white">
        <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
        <div className="flex items-end justify-between rounded-t-[5px] bg-[#1f7a4d] px-5 pb-2.5 pt-5 text-lg font-bold text-white">
          <span>Lunes</span>
          <span className="tabular-nums">07:55</span>
        </div>
        <ul className="bg-[linear-gradient(transparent_41px,rgba(6,114,214,0.18)_41px)] bg-[length:100%_42px] px-5 pb-4">
          {done.map((t, i) => (
            <li key={t} className="flex h-[42px] items-end gap-3 pb-1 font-hand text-2xl font-bold leading-none text-[#22408f]">
              <span className="relative mb-0.5 h-4 w-4 shrink-0 rounded-[3px] border-2 border-zinc-400">
                <Chalk
                  viewBox="0 0 24 24"
                  d="M3 12l6 8L23 0"
                  color="#1f7a4d"
                  width={4}
                  delay={0.5 + i * 0.25}
                  duration={0.3}
                  className="absolute -left-0.5 -top-2 h-5 w-6"
                />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </Paper>
      <Paper from={[60, 40, 24]} rotate={5} delay={0.8} className="absolute bottom-1 right-0 z-10 w-36 bg-[#ffe27a] p-3 font-hand text-xl font-bold leading-[1.05]">
        ¡Domingo libre!
      </Paper>
    </div>
  );
}

/* "¿Mañana hay clases?" ahora tiene una única respuesta oficial */
const families = [['SM', 'bg-brand'], ['TR', 'bg-gov'], ['VG', 'bg-[#1f7a4d]'], ['LP', 'bg-violet-600']];

function MessageScene() {
  return (
    <div className="relative mx-auto h-[330px] w-full max-w-[290px]">
      <Paper from={[0, 60, 8]} rotate={2} className="absolute inset-x-4 top-1 overflow-hidden rounded-[1.75rem] border-[6px] border-zinc-900 bg-[#f1f3f6]">
        <div className="bg-brand px-4 py-3 text-white">
          <p className="text-sm font-bold">Tu Institución</p>
          <p className="text-xs text-white/90">App para familias</p>
        </div>
        <div className="p-3">
          <div className="rounded-xl bg-white p-3.5 shadow-sm">
            <p className="mb-1 text-xs font-bold text-brand">Comunicado oficial</p>
            <p className="mb-1 font-bold leading-snug">Mañana hay clases en el horario habitual.</p>
            <p className="text-xs text-zinc-600">Dirección · 18:05</p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5, ease: EASE_OUT }}
            className="mt-2.5 rounded-xl bg-white p-3.5 shadow-sm"
          >
            <div className="mb-2.5 flex -space-x-1.5">
              {families.map(([n, bg]) => (
                <span key={n} className={cn('flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold text-white', bg)}>{n}</span>
              ))}
              <span className="flex h-8 items-center pl-4 text-xs font-bold text-zinc-600">+24</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-zinc-200">
              <motion.div initial={{ width: '8%' }} animate={{ width: '100%' }} transition={{ delay: 1, duration: 1.4, ease: EASE_OUT }} className="h-full rounded-full bg-[#1f7a4d]" />
            </div>
            <p className="mt-2 flex items-center gap-1 text-xs font-bold text-[#1f7a4d]"><Check className="h-3.5 w-3.5" /> Leído por las 28 familias</p>
          </motion.div>
        </div>
      </Paper>
    </div>
  );
}

function BotScene() {
  const bubble = (delay) => ({
    initial: { opacity: 0, y: 16, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { delay, duration: 0.45, ease: EASE_OUT },
  });
  return (
    <div className="relative mx-auto h-[330px] w-full max-w-[300px]">
      <Paper from={[0, -50, 6]} rotate={-2} className="absolute inset-x-1 top-4 rounded-2xl bg-white p-4">
        <div className="mb-4 flex items-center gap-3 border-b border-zinc-200 pb-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1f7a4d] text-white"><Bot className="h-5 w-5" /></span>
          <div>
            <p className="text-sm font-bold">Asistente de la escuela</p>
            <p className="text-xs text-zinc-600">Responde las 24 horas</p>
          </div>
        </div>
        <div className="flex flex-col gap-2.5 text-sm leading-snug">
          <motion.p {...bubble(0.4)} className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-zinc-100 px-3.5 py-2.5">
            ¿Hasta cuándo puedo inscribir a mi hija?
          </motion.p>
          <motion.p {...bubble(1.1)} className="max-w-[88%] rounded-2xl rounded-bl-sm bg-[#1f7a4d] px-3.5 py-2.5 text-white">
            Hasta el viernes. Te dejo el formulario para completarlo online.
          </motion.p>
          <motion.p {...bubble(1.8)} className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-zinc-100 px-3.5 py-2.5">
            ¡Genial, gracias!
          </motion.p>
        </div>
      </Paper>
      <Paper from={[-50, 40, -20]} rotate={-5} delay={1.6} className="absolute bottom-1 left-0 z-10 w-36 bg-[#ffe27a] p-3 font-hand text-xl font-bold leading-[1.05]">
        Eran las 23:10
      </Paper>
    </div>
  );
}

function Stamp({ children, delay, className }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 2.4, rotate: -28 }}
      animate={{ opacity: 0.9, scale: 1, rotate: -12 }}
      transition={{ delay, type: 'spring', stiffness: 320, damping: 17 }}
      className={cn('absolute rounded-[5px] border-[3px] px-2.5 py-0.5 text-lg font-bold uppercase tracking-wider', className)}
    >
      {children}
    </motion.span>
  );
}

function AdminScene() {
  const row = 'flex justify-between border-b border-dashed border-zinc-300 py-1.5 text-sm';
  return (
    <div className="relative mx-auto h-[368px] w-full max-w-[300px]">
      <Paper from={[-40, -50, -12]} rotate={-3} className="absolute left-0 top-0 w-[250px] rounded-[5px] bg-white px-5 pb-[4.25rem] pt-4">
        <p className="mb-2 font-bold">Ficha de inscripción</p>
        <p className={row}><span className="text-zinc-600">Alumno</span> Tomás R.</p>
        <p className={row}><span className="text-zinc-600">Nivel</span> Primaria · 1° A</p>
        <Stamp delay={0.7} className="bottom-3 right-3 border-[#1f7a4d] text-[#1f7a4d]">Inscripto</Stamp>
      </Paper>
      <Paper from={[50, 60, 16]} rotate={3} delay={0.25} className="absolute bottom-0 right-0 z-10 w-[240px] rounded-[5px] bg-[#fffdf8] px-5 pb-[4.25rem] pt-4">
        <p className="mb-2 font-bold">Recibo de cuota</p>
        <p className={row}><span className="text-zinc-600">Familia</span> Gómez</p>
        <p className={row}><span className="text-zinc-600">Mes</span> Marzo</p>
        <Stamp delay={1.1} className="bottom-3 right-4 border-brand text-brand">Pagado</Stamp>
      </Paper>
    </div>
  );
}

/* ---------------------------------------------------------------- Carpeta */

const modules = [
  {
    id: 'academica', tab: 'Académica', icon: BookOpen, color: '#E52625', Scene: AcademicScene,
    title: 'Gestión Académica y Aula Virtual',
    text: 'Centralizá planificaciones, notas, asistencias y contenidos pedagógicos en un entorno intuitivo diseñado para el docente moderno.',
    bullets: ['Aula virtual interactiva', 'Carga de notas y libretas digitales'],
  },
  {
    id: 'comunicacion', tab: 'Comunicación', icon: Smartphone, color: '#0672D6', Scene: MessageScene,
    title: 'Comunicación Móvil',
    text: 'Conectá a la escuela, padres y alumnos en tiempo real con nuestra App nativa.',
    bullets: ['Comunicaciones oficiales unificadas', 'Cuaderno de comunicaciones digital'],
  },
  {
    id: 'chatbot', tab: 'Chatbot IA', icon: Bot, color: '#1f7a4d', Scene: BotScene,
    title: 'Chatbot con IA',
    text: 'Automatizá respuestas a consultas frecuentes 24/7.',
    bullets: ['Chatbot educativo y de asistencia', 'Disponible a cualquier hora'],
  },
  {
    id: 'administracion', tab: 'Gestión', icon: ClipboardCheck, color: '#8a4fbf', Scene: AdminScene,
    title: 'Gestión Administrativa',
    text: 'Simplificá inscripciones y cobro de cuotas.',
    bullets: ['Inscripciones online', 'Pasarelas de cobro integradas', 'Emisión de facturas y recibos'],
  },
];

/* Las dos caras de la carpeta abierta */
function TextPage({ m, className }) {
  return (
    <div className={cn('flex min-h-[21rem] flex-col justify-center bg-[#fffdf8] px-6 pb-8 pt-14 text-zinc-900 sm:px-10 lg:min-h-[32rem] lg:py-14 lg:pl-14 lg:pr-20', className)}>
      <h3 className="mb-4 text-3xl font-bold leading-[1.1] tracking-[-0.025em] md:text-4xl">{m.title}</h3>
      <p className="mb-6 max-w-md text-base leading-relaxed text-zinc-700 md:text-lg">{m.text}</p>
      <ul className="mb-8 space-y-2.5">
        {m.bullets.map((b) => (
          <li key={b} className="flex items-start gap-3 font-bold">
            <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={3} style={{ color: m.color }} /> {b}
          </li>
        ))}
      </ul>
      <Link to="/plataforma" className="group inline-flex w-fit items-center gap-2 font-bold" style={{ color: m.color }}>
        Explorar módulo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
      </Link>
    </div>
  );
}

/* still: la escena aparece ya armada (para la hoja vieja, que no tiene que volver a animarse) */
function ScenePage({ m, still = false, className }) {
  return (
    <div
      aria-hidden
      className={cn(
        'flex items-center justify-center border-t border-zinc-200 bg-[#f4efe6] bg-[linear-gradient(rgba(6,114,214,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(6,114,214,0.09)_1px,transparent_1px)] bg-[length:22px_22px] px-4 py-10 lg:border-t-0 lg:pl-14 lg:pr-8',
        className,
      )}
    >
      {m && !still && <div className="w-full"><m.Scene /></div>}
      {m && still && (
        <StillContext.Provider value>
          <AnimatePresence initial={false}>
            <div key={m.id} className="w-full"><m.Scene /></div>
          </AnimatePresence>
        </StillContext.Provider>
      )}
    </div>
  );
}

const FLIP = { duration: 1, ease: [0.5, 0.05, 0.2, 1] };
const ROUND = { left: 'rounded-l-[1.25rem]', right: 'rounded-r-[1.25rem]' };

/* Una cara de la hoja que gira, con la sombra que toma al levantarse */
function Face({ back = false, side, children }) {
  return (
    <div className={cn('absolute inset-0 overflow-hidden [backface-visibility:hidden] [-webkit-backface-visibility:hidden]', ROUND[side], back && '[transform:rotateY(180deg)]')}>
      {children}
      <motion.div
        initial={{ opacity: back ? 0.45 : 0 }}
        animate={{ opacity: back ? 0 : 0.45 }}
        transition={FLIP}
        className={cn('absolute inset-0 from-black/60 to-black/5', side === 'right' ? 'bg-gradient-to-r' : 'bg-gradient-to-l')}
      />
    </div>
  );
}

/*
 * La hoja en pleno giro.
 * - Desktop: gira sobre los anillos del centro. Al avanzar va de derecha a
 *   izquierda (su dorso es el texto nuevo); al volver, al revés.
 * - Celular: se levanta por encima del espiral, como un anotador.
 */
function TurningLeaf({ from, to, forward, wide, onDone }) {
  if (!wide) {
    return (
      <motion.div
        initial={{ rotateX: 0, opacity: 1 }}
        animate={{ rotateX: 96, opacity: [1, 1, 0] }}
        transition={{ ...FLIP, duration: 0.8, opacity: { duration: 0.8, times: [0, 0.85, 1] } }}
        onAnimationComplete={onDone}
        className="absolute inset-x-0 top-0 z-20 origin-top overflow-hidden rounded-[1rem] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.5)]"
      >
        <TextPage m={from} />
        <ScenePage m={from} still />
      </motion.div>
    );
  }
  const side = forward ? 'right' : 'left';
  const other = forward ? 'left' : 'right';
  return (
    <motion.div
      initial={{ rotateY: 0 }}
      animate={{ rotateY: forward ? -180 : 180 }}
      transition={FLIP}
      onAnimationComplete={onDone}
      className={cn('absolute inset-y-0 z-20 w-1/2 [transform-style:preserve-3d]', forward ? 'right-0 origin-left' : 'left-0 origin-right')}
    >
      <Face side={side}>{forward ? <ScenePage m={from} still className="h-full" /> : <TextPage m={from} className="h-full" />}</Face>
      {/* Al volver, el dorso llega en blanco y los papeles caen al apoyarse */}
      <Face back side={other}>{forward ? <TextPage m={to} className="h-full" /> : <ScenePage className="h-full" />}</Face>
    </motion.div>
  );
}

function useWide() {
  const query = '(min-width: 1024px)';
  const [wide, setWide] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setWide(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return wide;
}

function Folder() {
  const ref = useRef(null);
  const tabs = useRef([]);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const wide = useWide();
  const [{ active, from, turn }, setPage] = useState({ active: 0, from: null, turn: 0 });
  const [auto, setAuto] = useState(true);
  const m = modules[active];
  const turning = from !== null;
  const forward = turning && (active > from || (from === modules.length - 1 && active === 0 && auto));

  const goTo = useCallback((i) => {
    setPage((p) => (p.active === i ? p : { active: i, from: reduce ? null : p.active, turn: p.turn + 1 }));
  }, [reduce]);
  const endTurn = () => setPage((p) => ({ ...p, from: null }));

  // Pasa de hoja sola hasta que la persona interactúa con la carpeta
  useEffect(() => {
    // En pantallas chicas cada hoja tiene otro alto: pasar sola movería la página
    if (!auto || !inView || reduce || !wide) return undefined;
    const t = setTimeout(() => goTo((active + 1) % modules.length), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [active, auto, inView, reduce, wide, goTo]);

  const select = (i) => {
    setAuto(false);
    goTo(i);
  };
  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + modules.length) % modules.length;
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <div ref={ref} onPointerEnter={(e) => e.pointerType === 'mouse' && setAuto(false)} onFocus={() => setAuto(false)}>
      {/* Separadores */}
      <div role="tablist" aria-label="Módulos de NODOS" onKeyDown={onKey} className="relative flex items-end gap-1 px-3 md:gap-2 md:px-8">
        {modules.map((mod, i) => {
          const on = i === active;
          return (
            <button
              key={mod.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${mod.id}`}
              aria-selected={on}
              aria-controls="carpeta-hoja"
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              style={{ backgroundColor: mod.color }}
              className={cn(
                'flex min-w-0 flex-1 flex-col items-center justify-end gap-1 rounded-t-xl px-1 pt-2.5 text-[11px] font-bold text-white transition-[padding,filter] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-white sm:flex-row sm:justify-center sm:gap-2 sm:rounded-t-2xl sm:px-4 sm:text-base',
                on ? 'pb-5 sm:pb-6 sm:pt-4' : 'pb-2.5 brightness-90 hover:pb-4 hover:brightness-100 sm:pb-3 sm:pt-3.5 sm:hover:pb-5',
              )}
            >
              <mod.icon aria-hidden className="h-5 w-5 shrink-0" />
              {mod.tab}
            </button>
          );
        })}
      </div>

      {/* Tapa + hojas */}
      <motion.div
        animate={{ backgroundColor: m.color }}
        transition={{ duration: 0.5 }}
        className="relative rounded-[1.5rem] p-2.5 shadow-[0_45px_90px_-40px_rgba(40,10,10,0.6)] md:rounded-[2rem] md:p-4"
      >
        <div
          role="tabpanel"
          id="carpeta-hoja"
          aria-labelledby={`tab-${m.id}`}
          className="relative grid [perspective:2200px] lg:grid-cols-2"
        >
          {/* Hojas apoyadas: mientras gira, un lado muestra la nueva y el otro la anterior */}
          <TextPage m={wide && turning && forward ? modules[from] : m} className="rounded-t-[1rem] lg:rounded-l-[1.25rem] lg:rounded-tr-none" />
          <ScenePage
            key={wide && turning && !forward ? `prev-${turn}` : m.id}
            m={wide && turning && !forward ? modules[from] : m}
            still={wide && turning && !forward}
            className="rounded-b-[1rem] lg:rounded-r-[1.25rem] lg:rounded-bl-none"
          />

          {turning && (
            <div key={turn} inert="" aria-hidden className="contents">
              <TurningLeaf from={modules[from]} to={m} forward={forward} wide={wide} onDone={endTurn} />
            </div>
          )}

          {/* Sombra del lomo y anillos */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-20 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/15 to-transparent lg:block" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-3 z-30 flex justify-around px-6 lg:inset-x-auto lg:inset-y-10 lg:left-1/2 lg:-translate-x-1/2 lg:flex-col lg:justify-between lg:px-0">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="h-6 w-2.5 rounded-full bg-gradient-to-r from-zinc-500 via-zinc-100 to-zinc-500 shadow-md lg:h-3 lg:w-14 lg:bg-gradient-to-b" />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function SolutionSection() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="container-custom max-w-6xl">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <Reveal>
            <h2 className="max-w-3xl text-[2.35rem] font-bold leading-[1.08] tracking-[-0.035em] text-zinc-900 dark:text-white sm:text-5xl md:text-6xl">
              Una solución integral que libera el potencial de tu{' '}
              <span className="relative inline-block text-brand dark:text-[#ff5a56]">
                institución.
                <Chalk viewBox="0 0 300 14" d="M3 9C60 3 120 4 170 7s90 2 127-3" color="#E52625" delay={0.6} className="absolute -bottom-[0.1em] left-0 h-[0.14em] w-full" />
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.2} className="shrink-0">
            <GlassButton to="/plataforma" size="md" className="whitespace-nowrap">
              Ver todas las funciones <ArrowRight className="h-4 w-4" />
            </GlassButton>
          </Reveal>
        </div>
        <Reveal y={60} blur={false} delay={0.1}>
          <Folder />
        </Reveal>
      </div>
    </section>
  );
}
