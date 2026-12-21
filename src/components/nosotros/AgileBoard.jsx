import React, { useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, useInView, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/motion/primitives.jsx';
import { cn } from '@/lib/utils';

/* Cómo trabajamos: una pizarra blanca con notas que van pasando a "Listo" */
const columns = ['Por hacer', 'En curso', 'Listo'];
const notes = [
  { id: 'SCRUM', col: 2, bg: 'bg-[#ffc9c6]', rotate: -3 },
  { id: 'Desarrollo iterativo', col: 1, bg: 'bg-[#ffe27a]', rotate: 2 },
  { id: 'KANBAN', col: 1, bg: 'bg-[#cfe6fb]', rotate: -2 },
  { id: 'Mejora continua', col: 0, bg: 'bg-[#cdebd8]', rotate: 3 },
  { id: 'Orientación a datos', col: 0, bg: 'bg-[#e4d3f5]', rotate: -2 },
];
const START = Object.fromEntries(notes.map((n) => [n.id, n.col]));
const next = (state, id) => ({ ...state, [id]: (state[id] + 1) % columns.length });

export function AgileBoard() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [state, setState] = useState(START);

  // Avanza de a una nota: primero las que están en curso; con todo listo, vuelve a empezar
  useEffect(() => {
    if (!inView || reduce) return undefined;
    const pending = notes.find((n) => state[n.id] === 1) || notes.find((n) => state[n.id] === 0);
    const t = setTimeout(() => setState(pending ? next(state, pending.id) : START), pending ? 1900 : 3200);
    return () => clearTimeout(t);
  }, [state, inView, reduce]);

  return (
    <section className="overflow-hidden px-3 py-12 md:px-6 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <Reveal className="px-2 lg:px-0">
          <h2 className="mb-6 text-[2.35rem] font-bold leading-[1.08] tracking-[-0.035em] text-zinc-900 dark:text-white sm:text-5xl">Trabajamos con Metodologías Ágiles</h2>
          <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300 md:text-lg">
            Aplicamos frameworks como SCRUM y KANBAN. Apostamos a la mejora continua como motor de crecimiento. Creemos en el poder de la innovación aplicada para generar impacto real, de adentro hacia afuera.
          </p>
        </Reveal>

        <Reveal y={60} blur={false}>
          <div ref={ref} className="rounded-[14px] bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-300 p-2.5 shadow-[0_40px_70px_-30px_rgba(30,30,50,0.6)] md:p-3.5">
            <div className="relative rounded-[6px] bg-[linear-gradient(125deg,#fff_30%,#eef1f5_45%,#fff_60%)] text-zinc-900 shadow-[inset_0_0_16px_rgba(0,0,0,0.18)]">
              <LayoutGroup>
                <div className="grid grid-cols-3">
                  {columns.map((c, ci) => (
                    <div key={c} className={cn('min-h-[26rem] px-1.5 pb-5 pt-4 sm:px-4 md:min-h-[29rem]', ci > 0 && 'border-l-[3px] border-[#22408f]/60')}>
                      <h3 className="mb-4 border-b-[3px] border-[#22408f]/60 pb-2 text-center font-hand text-2xl font-bold leading-none text-[#22408f] sm:text-4xl">{c}</h3>
                      <ul className="flex flex-col items-center gap-2.5 sm:gap-3">
                        {notes.filter((n) => state[n.id] === ci).map((n) => (
                          <motion.li key={n.id} layoutId={`nota-${n.id}`} animate={{ rotate: n.rotate }} transition={{ type: 'spring', stiffness: 130, damping: 16 }} className="w-full max-w-[9.5rem]">
                            <button
                              type="button"
                              aria-label={`${n.id}: ${c}. Pasar a la siguiente columna`}
                              onClick={() => setState((s) => next(s, n.id))}
                              className={cn('flex min-h-[3.75rem] w-full items-center justify-center px-1.5 py-2 text-center font-hand text-lg font-bold leading-[0.95] shadow-[0_10px_14px_-8px_rgba(0,0,0,0.5)] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand sm:min-h-[4.25rem] sm:text-2xl sm:leading-[0.95]', n.bg)}
                            >
                              {n.id}
                            </button>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </LayoutGroup>
            </div>
            {/* Bandeja con marcadores */}
            <div aria-hidden className="mx-auto flex h-5 w-2/3 items-end justify-center gap-4">
              {['#E52625', '#22408f', '#1f7a4d'].map((c) => <span key={c} style={{ backgroundColor: c }} className="h-2.5 w-14 rounded-full shadow-md sm:w-20" />)}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
