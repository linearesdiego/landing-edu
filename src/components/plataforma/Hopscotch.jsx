import React from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '@/components/motion/primitives.jsx';
import { Chalk, inView } from '@/components/home/paper.jsx';

/* Cómo empezar: tres saltos en una rayuela */
const steps = [
  { color: '#ffe27a', title: 'Agendá una demo', text: '30 minutos por Google Meet para conocer la plataforma y entender lo que tu institución necesita.' },
  { color: '#9ed0ff', title: 'Configuramos tu NODOS', text: 'Adaptamos la plataforma con tu identidad, tus niveles y los módulos que vas a usar.' },
  { color: '#ffaaa6', title: 'Conectá a tu comunidad', text: 'Directivos, docentes y familias empiezan a trabajar sobre una única plataforma.' },
];
const SQUARE = 'M4 5C60 2 140 6 196 3c2 60-1 130 1 193-60 3-130-1-192 1C3 140 6 60 4 5Z';

export function Hopscotch() {
  return (
    <section className="px-3 py-12 md:px-6 md:py-20">
      <Reveal y={60} blur={false} className="mx-auto max-w-[1400px]">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-[#4d5058] text-white shadow-[inset_0_0_90px_rgba(0,0,0,0.45),0_40px_80px_-40px_rgba(0,0,0,0.7)] md:rounded-[2.25rem]">
          <div aria-hidden className="noise absolute inset-0 opacity-50 mix-blend-overlay" />
          <div className="relative mx-auto max-w-6xl px-5 py-14 md:px-10 md:py-20">
            <h2 className="mb-12 max-w-3xl text-[2.35rem] font-bold leading-[1.08] tracking-[-0.035em] sm:text-5xl md:mb-16 md:text-6xl">
              Empezar es más simple de lo que creés.
            </h2>
            <ol className="mx-auto grid max-w-md lg:max-w-none lg:grid-cols-[1fr_1fr_1fr_0.62fr]">
              {steps.map((s, i) => (
                <li key={s.title} className="relative -mt-1 min-h-[250px] px-7 py-8 lg:-ml-1 lg:mt-0 lg:min-h-[330px] lg:px-8 lg:py-10">
                  <Chalk viewBox="0 0 200 200" d={SQUARE} color="#f4f4f5" width={2.2} delay={0.2 + i * 0.45} duration={0.8} className="absolute inset-0 h-full w-full" />
                  <motion.span
                    initial={{ opacity: 0, y: -60, rotate: -14 }}
                    whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 4 : -4 }}
                    viewport={inView}
                    transition={{ delay: 0.5 + i * 0.45, type: 'spring', stiffness: 170, damping: 9 }}
                    style={{ color: s.color }}
                    className="mb-3 block w-fit font-hand text-8xl font-bold leading-[0.8] lg:text-9xl lg:leading-[0.8]"
                  >
                    {i + 1}
                  </motion.span>
                  <h3 className="mb-2 text-2xl font-bold leading-tight tracking-tight">{s.title}</h3>
                  <p className="leading-relaxed text-white/90">{s.text}</p>
                </li>
              ))}
              <li aria-hidden className="relative -mt-1 flex min-h-[150px] items-center justify-center lg:-ml-1 lg:mt-0">
                <Chalk viewBox="0 0 120 200" d="M3 4c70-4 113 40 113 97S70 200 4 196C2 130 5 70 3 4Z" color="#f4f4f5" width={2.2} delay={1.6} duration={0.8} className="absolute inset-0 hidden h-full w-full lg:block" />
                <Chalk viewBox="0 0 200 120" d="M4 3c-4 70 40 113 97 113s99-46 95-112C130 2 70 5 4 3Z" color="#f4f4f5" width={2.2} delay={0.4} duration={0.8} className="absolute inset-0 h-full w-full lg:hidden" />
                <motion.span initial={{ opacity: 0, scale: 0.3 }} whileInView={{ opacity: 1, scale: 1 }} viewport={inView} transition={{ delay: 2, type: 'spring', stiffness: 200, damping: 9 }} className="-rotate-6 font-hand text-5xl font-bold text-[#a9ecc4]">¡Listo!</motion.span>
              </li>
            </ol>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
