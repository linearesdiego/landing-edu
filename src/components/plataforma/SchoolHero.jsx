import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, HeartHandshake, LayoutDashboard, MonitorPlay, Receipt } from 'lucide-react';
import { EASE_OUT, SplitText } from '@/components/motion/primitives.jsx';
import { GlassButton, GlowButton } from '@/components/motion/ui.jsx';
import { cn } from '@/lib/utils';

/*
 * "Toda tu institución": la fachada de una escuela. Cada ventana es un área;
 * al tocarla se enciende y abajo se lee qué resuelve NODOS ahí.
 */
const rooms = [
  { id: 'aula', name: 'Aula', icon: BookOpen, title: 'Gestión Académica', text: 'Notas, asistencia y libretas digitales, sin planillas.' },
  { id: 'direccion', name: 'Dirección', icon: LayoutDashboard, title: 'Gestión Directiva', text: 'Indicadores en tiempo real para decidir con datos.' },
  { id: 'familias', name: 'Familias', icon: HeartHandshake, title: 'Gestión de Comunidad', text: 'Todo lo que pasa en la escuela, en la app de cada familia.', door: true },
  { id: 'secretaria', name: 'Secretaría', icon: Receipt, title: 'Gestión Financiera', text: 'Inscripciones, cobros, facturas y recibos en un mismo lugar.' },
  { id: 'virtual', name: 'Aula virtual', icon: MonitorPlay, title: 'Aula virtual', text: 'Los contenidos siguen disponibles cuando suena el timbre.' },
];

function Opening({ room, active, onSelect, className }) {
  const Icon = room.icon;
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onSelect()}
      className={cn(
        'group flex flex-col items-center gap-2.5 rounded-lg px-1 text-zinc-900 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-brand',
        room.door ? 'justify-end' : 'justify-center',
        className,
      )}
    >
      <span
        className={cn(
          'flex w-full max-w-[9.5rem] items-center justify-center border-[6px] transition-colors duration-300 md:border-8',
          room.door ? 'order-2 h-28 rounded-t-full border-b-0 md:h-36' : 'h-24 rounded-[6px] md:h-28',
          active ? 'border-brand bg-[#ffe27a] text-brand' : 'border-white bg-[#7db8e3] text-white',
        )}
      >
        <Icon aria-hidden strokeWidth={1.8} className="h-9 w-9 transition-transform duration-300 group-hover:scale-110 md:h-12 md:w-12" />
      </span>
      <span className="text-base font-bold leading-none md:text-lg">{room.name}</span>
    </button>
  );
}

function School() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(-1);
  const [intro, setIntro] = useState(reduce ? rooms.length : 0);
  const room = rooms[active];

  // Saludo inicial: las ventanas se encienden una vez, de izquierda a derecha
  useEffect(() => {
    if (intro >= rooms.length) return undefined;
    const t = setTimeout(() => setIntro(intro + 1), intro === 0 ? 1300 : 260);
    return () => clearTimeout(t);
  }, [intro]);
  const greeting = intro > 0 && intro < rooms.length ? intro - 1 : -1;

  const select = (i) => {
    setIntro(rooms.length);
    setActive(i);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 1, ease: EASE_OUT }}
      className="relative mx-auto w-full max-w-5xl px-4"
    >
      {/* Frontón con reloj */}
      <svg aria-hidden viewBox="0 0 360 112" className="relative z-10 mx-auto -mb-px block w-[19rem] md:w-[24rem]">
        <path d="M180 0 356 92H4Z" fill="#E52625" /><path d="M180 22 310 90H50Z" fill="#fbf3e4" /><path d="M0 90h360v22H0z" fill="#E52625" />
        <circle cx="180" cy="64" r="17" fill="#fff" stroke="#E52625" strokeWidth="4" /><path d="M180 55v9l6 4" stroke="#18181b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <div className="border-t-[10px] border-brand bg-[#fbf3e4]">
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 px-5 pt-7 md:grid-cols-5 md:gap-x-6 md:px-10 md:pt-7">
          {rooms.map((r, i) => (
            <Opening key={r.id} room={r} active={i === active || i === greeting} onSelect={() => select(i)} className={r.door ? 'order-last col-span-2 md:order-none md:col-span-1' : 'md:pb-8'} />
          ))}
        </div>
      </div>
      {/* Vereda: qué resuelve la sala elegida */}
      <div className="-mx-4 flex min-h-[6rem] items-center justify-center bg-white px-5 py-5 text-center text-zinc-900 md:mx-0 md:min-h-[5rem]">
        <p key={room?.id || 'inicio'} className="animate-in fade-in text-base leading-snug duration-300 md:text-xl">
          {room ? <><strong>{room.title}.</strong> {room.text}</> : <>Elegí un área y mirá qué resuelve NODOS.</>}
        </p>
      </div>
    </motion.div>
  );
}

export function SchoolHero() {
  const rise = (delay) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.8, ease: EASE_OUT } });
  return (
    <section className="relative overflow-hidden bg-[#dcedf9] pt-28 dark:bg-[#141d3f]">
      <div className="mx-auto mb-12 max-w-4xl px-4 text-center md:mb-8">
        <SplitText
          animateOnMount
          delay={0.1}
          as="h1"
          segments={[{ text: 'Toda tu institución,' }, { br: true, className: 'hidden sm:block' }, { text: 'en una sola plataforma.' }]}
          className="mb-5 text-[2.6rem] font-bold leading-[1.04] tracking-[-0.04em] text-zinc-900 dark:text-white sm:text-6xl md:text-7xl"
        />
        <motion.p {...rise(0.35)} className="mx-auto mb-7 max-w-2xl text-balance text-lg leading-relaxed text-zinc-700 dark:text-zinc-200 md:text-xl">
          Lo académico, las familias y la administración, conectados y con la identidad de tu escuela.
        </motion.p>
        <motion.div {...rise(0.5)} className="flex flex-col justify-center gap-3 px-2 sm:flex-row sm:px-0">
          <GlowButton to="/contacto#agendar">Agendar demostración</GlowButton>
          <GlassButton onClick={() => document.getElementById('ecosistema')?.scrollIntoView({ behavior: 'smooth' })}>Ver cómo funciona</GlassButton>
        </motion.div>
      </div>
      <School />
    </section>
  );
}
