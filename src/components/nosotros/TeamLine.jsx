import React from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '@/components/motion/primitives.jsx';
import { Chalk, inView } from '@/components/home/paper.jsx';

/* El equipo: fotos colgadas de un piolín con broches */
const team = [
  { id: 'cristian', name: 'Cristian Gonzalez', role: 'CEO & Co-Founder', bio: 'Visión estratégica y liderazgo para escalar el impacto de NODOS en toda Latinoamérica.', image: '/team/cristian-gonzalez.jpg', rotate: -3, pin: '#E52625' },
  { id: 'sebastian', name: 'Sebastian Avila', role: 'Co-Founder & Director', bio: 'Liderazgo técnico e innovación continua en el ecosistema de productos de la plataforma.', image: '/team/sebastian-avila.jpg', rotate: 2, pin: '#0672D6' },
  { id: 'marcelo', name: 'Marcelo Cuenca', role: 'Head of Sales', bio: 'Expansión de mercado, estrategias comerciales y consolidación de alianzas B2B y B2G.', image: '', rotate: -2, pin: '#1f7a4d' },
];

function Photo({ member, delay }) {
  return (
    <li className="relative flex justify-center pt-[26px]">
      {/* Tramo de piolín, vencido por el peso de la foto */}
      <svg aria-hidden viewBox="0 0 100 26" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[26px] w-full overflow-visible text-[#8a6a45] dark:text-[#c9ab82]">
        <path d="M0 1Q40 3 50 24 60 3 100 1" fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
      <motion.div
        initial={{ opacity: 0, rotate: member.rotate * -7 }}
        whileInView={{ opacity: 1, rotate: member.rotate }}
        viewport={inView}
        transition={{ type: 'spring', stiffness: 45, damping: 5, delay, opacity: { duration: 0.3, delay } }}
        whileHover={{ rotate: -member.rotate, transition: { type: 'spring', stiffness: 60, damping: 5 } }}
        style={{ originX: 0.5, originY: 0 }}
        className="relative w-[18.5rem] rounded-[4px] bg-[#fffdf8] p-3.5 pb-7 text-zinc-900 shadow-[0_35px_55px_-25px_rgba(50,25,5,0.75)] sm:w-full sm:max-w-[20rem]"
      >
        {/* Broche */}
        <span aria-hidden className="absolute -top-6 left-1/2 z-10 h-14 w-4 -translate-x-1/2 rounded-[4px] bg-[linear-gradient(90deg,rgba(255,255,255,0.4),transparent_45%,rgba(0,0,0,0.25))] shadow-md" style={{ backgroundColor: member.pin }}>
          <span className="absolute inset-x-[-2px] top-5 h-1.5 rounded-full bg-zinc-300 shadow" />
        </span>
        <div className="aspect-square overflow-hidden bg-zinc-200 shadow-[inset_0_0_12px_rgba(0,0,0,0.35)]">
          {member.image ? (
            <img src={member.image} alt={`Foto de ${member.name}`} width={480} height={480} loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <div aria-hidden style={{ backgroundColor: member.pin }} className="flex h-full w-full items-center justify-center font-hand text-9xl font-bold text-white">
              {member.name.split(' ').map((n) => n[0]).join('')}
            </div>
          )}
        </div>
        <div className="px-1.5 pt-5 text-center">
          <h3 className="text-2xl font-bold leading-tight tracking-tight">{member.name}</h3>
          <p className="mb-3 font-bold text-brand">{member.role}</p>
          <p className="text-base leading-relaxed text-zinc-700">{member.bio}</p>
        </div>
      </motion.div>
    </li>
  );
}

export function TeamLine() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="container-custom mb-14 grid max-w-6xl items-end gap-6 md:mb-20 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <Reveal>
          <h2 className="text-[2.35rem] font-bold leading-[1.08] tracking-[-0.035em] text-zinc-900 dark:text-white sm:text-5xl md:text-6xl">
            El talento detrás del{' '}
            <span className="relative inline-block text-brand dark:text-[#ff5a56]">
              ecosistema
              <Chalk viewBox="0 0 300 14" d="M3 9C60 3 120 4 170 7s90 2 127-3" color="#E52625" delay={0.6} className="absolute -bottom-[0.08em] left-0 h-[0.14em] w-full" />
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300 md:text-lg">
            Un equipo interdisciplinario que combina expertise técnico, conocimiento pedagógico y visión de negocios.
          </p>
        </Reveal>
      </div>
      <ul className="mx-auto grid max-w-[1280px] gap-y-14 sm:grid-cols-2 lg:grid-cols-3 [&>*]:px-3">
        {team.map((m, i) => <Photo key={m.id} member={m} delay={i * 0.18} />)}
      </ul>
    </section>
  );
}
