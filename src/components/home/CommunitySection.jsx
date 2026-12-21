import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, HeartHandshake, School, Users } from 'lucide-react';
import { Counter, Reveal } from '@/components/motion/primitives.jsx';
import { GlowButton } from '@/components/motion/ui.jsx';
import { cn } from '@/lib/utils';
import { Chalk, inView } from './paper.jsx';

/*
 * "Educación conectada.": la cartelera de la escuela. Un hilo rojo va de chinche
 * en chinche uniendo a toda la comunidad (la idea de NODOS).
 */

/* Orden en que el hilo recorre las chinches */
const THREAD = ['mision', 'usuarios', 'instituciones', 'familias', 'docentes', 'estudiantes'];

function Pin({ id }) {
  return (
    <span
      data-pin={id}
      className="absolute left-1/2 top-0 z-30 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#e9e9ec_35%,#a9a9b2)] shadow-[0_5px_6px_rgba(0,0,0,0.45)]"
    />
  );
}

/* Papel colgado de su chinche: entra balanceándose y se mece al pasar el mouse */
function Pinned({ id, rotate, delay = 0, className, paperClassName, children }) {
  return (
    <div className={cn('relative', className)}>
      <Pin id={id} />
      <motion.div
        initial={{ opacity: 0, y: -30, rotate: rotate - 16 }}
        whileInView={{ opacity: 1, y: 0, rotate }}
        viewport={inView}
        transition={{ type: 'spring', stiffness: 70, damping: 6, delay, opacity: { duration: 0.3, delay } }}
        whileHover={{ rotate: -rotate, transition: { type: 'spring', stiffness: 90, damping: 5 } }}
        style={{ originX: 0.5, originY: 0 }}
        className={cn('h-full rounded-[5px] shadow-[0_22px_35px_-16px_rgba(45,22,4,0.8)]', paperClassName)}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* El hilo mide dónde quedó cada chinche, así funciona en cualquier tamaño */
function Thread({ boardRef }) {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    const board = boardRef.current;
    const measure = () => {
      const b = board.getBoundingClientRect();
      const pts = THREAD.map((id) => {
        const r = board.querySelector(`[data-pin="${id}"]`).getBoundingClientRect();
        return [r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top];
      });
      setLinks(pts.slice(1).map(([x2, y2], i) => {
        const [x1, y1] = pts[i];
        const flat = Math.abs(y2 - y1) < 90;
        const sag = flat ? 12 : 0;
        return {
          d: `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}`,
          // Los tramos que cruzarían un papel pasan por detrás, para no tapar el texto
          front: flat,
        };
      }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(board);
    return () => ro.disconnect();
  }, [boardRef]);

  return [false, true].map((front) => (
    <svg key={String(front)} aria-hidden fill="none" className={cn('pointer-events-none absolute inset-0 h-full w-full', front ? 'z-20 drop-shadow-[0_4px_2px_rgba(0,0,0,0.35)]' : 'z-0')}>
      {links.map((l, i) => l.front === front && (
        <motion.path
          key={THREAD[i]}
          d={l.d}
          stroke="#E52625"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ pathLength: { delay: 0.7 + i * 0.35, duration: 0.5, ease: 'easeInOut' }, opacity: { delay: 0.7 + i * 0.35, duration: 0.05 } }}
        />
      ))}
    </svg>
  ));
}

function Stat({ icon: Icon, value, label, big = false, className }) {
  return (
    <div className={cn('flex h-full flex-col items-center justify-center px-3 pb-6 pt-9 text-center', className)}>
      <Icon aria-hidden className={cn('mb-3', big ? 'h-9 w-9' : 'h-7 w-7')} />
      <p className={cn('mb-1 font-bold leading-none tracking-[-0.03em]', big ? 'text-[2.5rem] sm:text-5xl md:text-6xl' : 'text-3xl md:text-4xl')}>
        <Counter value={value} />
      </p>
      <p className={cn('font-bold leading-snug', big ? 'text-base md:text-lg' : 'text-sm md:text-base')}>{label}</p>
    </div>
  );
}

export function CommunitySection() {
  const boardRef = useRef(null);
  return (
    <section className="px-3 py-12 md:px-6 md:py-20">
      <Reveal y={60} blur={false} className="mx-auto max-w-[1400px]">
        {/* Marco + corcho */}
        <div className="rounded-[1.75rem] bg-gradient-to-b from-[#5a3d26] to-[#3b2615] p-2.5 shadow-[0_40px_90px_-35px_rgba(50,25,5,0.65)] md:rounded-[2.25rem] md:p-4">
          <div ref={boardRef} className="relative isolate overflow-hidden rounded-[1.25rem] bg-[#cf9d66] shadow-[inset_0_0_60px_rgba(70,35,5,0.55)] md:rounded-[1.5rem]">
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_30%,rgba(95,52,15,0.5)_0_1.5px,transparent_2px),radial-gradient(circle_at_70%_60%,rgba(255,230,190,0.5)_0_1.5px,transparent_2px),radial-gradient(circle_at_45%_85%,rgba(110,62,20,0.45)_0_1px,transparent_1.5px)] bg-[length:37px_29px,53px_41px,23px_31px] opacity-60" />
            <div aria-hidden className="absolute inset-0 -z-10 noise opacity-40 mix-blend-multiply" />
            <Thread boardRef={boardRef} />

            <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              {/* Hoja principal */}
              <Pinned id="mision" rotate={-1.5} paperClassName="bg-[#fffdf8] px-6 pb-9 pt-12 text-zinc-900 sm:px-10 sm:pb-11">
                <h2 className="mb-6 text-[2.6rem] font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
                  Educación{' '}
                  <span className="relative inline-block text-brand">
                    conectada.
                    <Chalk viewBox="0 0 300 14" d="M3 9C60 3 120 4 170 7s90 2 127-3" color="#E52625" delay={0.6} className="absolute -bottom-[0.1em] left-0 h-[0.14em] w-full" />
                  </span>
                </h2>
                <p className="mb-8 text-base leading-relaxed text-zinc-700 sm:text-lg">
                  Buscamos acercar mediante la tecnología a los actores más importantes de la educación: el docente y el alumno. Eliminamos las tareas administrativas para que el docente pueda centrarse 100% en la parte pedagógica, siempre con el objetivo de que el proceso educativo sea más sencillo e inclusivo.
                </p>
                <GlowButton to="/nosotros" className="whitespace-nowrap px-5 sm:px-8">Conocé nuestra historia</GlowButton>
              </Pinned>

              {/* Números de la comunidad */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-6 sm:gap-x-5">
                <Pinned id="usuarios" rotate={2} delay={0.15} className="sm:col-span-3" paperClassName="bg-brand text-white">
                  <Stat big icon={Users} value="700k" label="Usuarios activos" />
                </Pinned>
                <Pinned id="instituciones" rotate={-2.5} delay={0.3} className="sm:col-span-3 sm:mt-6" paperClassName="bg-gov text-white">
                  <Stat big icon={School} value="1.200+" label="Instituciones Públicas y Privadas" />
                </Pinned>
                <Pinned id="estudiantes" rotate={-3} delay={0.75} className="sm:col-span-2 sm:mt-3" paperClassName="bg-[#ffe27a] text-zinc-900">
                  <Stat icon={GraduationCap} value="196 mil" label="Estudiantes" />
                </Pinned>
                <Pinned id="docentes" rotate={2} delay={0.6} className="sm:col-span-2 sm:mt-8" paperClassName="bg-[#fffdf8] text-zinc-900">
                  <Stat icon={BookOpen} value="15 mil" label="Docentes" />
                </Pinned>
                <Pinned id="familias" rotate={-2} delay={0.45} className="col-span-2 mx-auto w-1/2 sm:mx-0 sm:mt-1 sm:w-auto" paperClassName="bg-[#1f7a4d] text-white">
                  <Stat icon={HeartHandshake} value="300 mil" label="Padres/tutores" />
                </Pinned>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
