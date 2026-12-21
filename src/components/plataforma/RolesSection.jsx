import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { GraduationCap, HeartHandshake, LayoutDashboard, Briefcase } from 'lucide-react';
import { EASE_OUT, Reveal } from '@/components/motion/primitives.jsx';
import { SectionHeading } from '@/components/motion/ui.jsx';
import { PreviewAcademic, PreviewCommunity, PreviewDirective, PreviewFinance } from './Previews.jsx';
import { Chalk, Pencil } from '@/components/home/paper.jsx';
import { cn } from '@/lib/utils';

const roles = [
  {
    id: 'docentes', tint: '#E52625', note: '¡Terminé a horario!',
    role: 'Docentes',
    module: 'Gestión Académica',
    icon: GraduationCap,
    title: 'Menos carga administrativa, más tiempo para enseñar.',
    text: 'Planificaciones, notas, asistencias y contenidos en un entorno intuitivo diseñado para el docente moderno. Cumplí con las normativas pedagógicas sin perder horas en planillas.',
    bullets: ['Aula virtual interactiva', 'Carga de notas y libretas digitales', 'Chatbot educativo y de asistencia'],
    color: 'from-brand-dark to-brand',
    url: 'academico',
    Preview: PreviewAcademic,
  },
  {
    id: 'familias', tint: '#0672D6', note: 'Me entero de todo',
    role: 'Familias',
    module: 'Gestión de Comunidad',
    icon: HeartHandshake,
    title: 'Familias informadas y cerca del proceso educativo.',
    text: 'Eliminá la informalidad: un canal institucional oficial, desde el celular, que reemplaza los grupos de chat y las notas en papel.',
    bullets: ['App móvil nativa para familias', 'Comunicaciones oficiales unificadas', 'Cuaderno de comunicaciones digital', 'Inscripciones online'],
    color: 'from-gov-dark to-gov',
    url: 'comunidad',
    Preview: PreviewCommunity,
  },
  {
    id: 'directivos', tint: '#1f7a4d', note: 'Lo veo en vivo',
    role: 'Directivos',
    module: 'Gestión Directiva',
    icon: LayoutDashboard,
    title: 'Decisiones estratégicas basadas en datos reales.',
    text: 'Indicadores de valor en tiempo real (BI) para ver el pulso de tu institución y anticiparte a los problemas.',
    bullets: ['Dashboard gerencial para directivos', 'Métricas de presentismo y rendimiento', 'Control del proceso de designaciones', 'Auditoría de cargos nivel medio y superior'],
    color: 'from-[#14603b] to-[#1f7a4d]',
    url: 'directivo',
    Preview: PreviewDirective,
  },
  {
    id: 'administracion', tint: '#8a4fbf', note: 'Todo en orden',
    role: 'Administración',
    module: 'Gestión Financiera',
    icon: Briefcase,
    title: 'Cobranza automática y recursos optimizados.',
    text: 'Automatizá la cobranza y la gestión administrativa para mejorar la rentabilidad institucional.',
    bullets: ['Pasarelas de cobro integradas', 'Automatización de morosidad', 'Emisión de facturas y recibos', 'Gestión administrativa docente'],
    color: 'from-[#6d3aa0] to-[#8a4fbf]',
    url: 'finanzas',
    Preview: PreviewFinance,
  },
];

/* El producto sobre el escritorio de la escuela */
function Desk({ role, animated = false }) {
  const screen = (
    <div className="relative z-10">
      <role.Preview color={role.color} />
    </div>
  );
  return (
    <div aria-hidden className="relative overflow-hidden rounded-[1.5rem] bg-[#c08a52] bg-[repeating-linear-gradient(90deg,rgba(80,45,15,0.35)_0_2px,transparent_2px_118px),repeating-linear-gradient(2deg,rgba(255,235,200,0.12)_0_3px,transparent_3px_11px)] p-4 pb-20 pt-6 shadow-[0_40px_80px_-35px_rgba(50,25,5,0.8)] md:rounded-[2rem] md:p-10 md:pb-24">
      {/* Tablet */}
      <div className="relative rounded-[1.5rem] bg-zinc-950 p-2.5 ring-1 ring-white/20 shadow-[0_35px_50px_-20px_rgba(30,12,0,0.85)] md:rounded-[1.75rem] md:p-4">
        <div className="relative min-h-[300px] overflow-hidden rounded-[1rem] bg-[#f4f1ed] p-4 dark:bg-[#2b2832] md:p-6 lg:min-h-[390px]">
          {animated ? (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={role.id} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.35, ease: EASE_OUT }}>
                {screen}
              </motion.div>
            </AnimatePresence>
          ) : screen}
        </div>
      </div>
      <motion.p
        key={role.id}
        initial={{ opacity: 0, rotate: 20, y: 40 }}
        whileInView={{ opacity: 1, rotate: -4, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 110, damping: 12, delay: 0.35 }}
        className="absolute bottom-5 left-5 z-20 max-w-[11rem] bg-[#ffe27a] px-4 py-3 font-hand text-2xl font-bold leading-none text-zinc-900 shadow-[0_16px_22px_-10px_rgba(30,12,0,0.7)] md:bottom-7 md:left-10 md:text-3xl"
      >
        {role.note}
      </motion.p>
      <Pencil color={role.tint} className="absolute bottom-5 right-[-1.5rem] !h-9 w-44 rotate-[-5deg] md:bottom-9 md:right-8 md:!h-11 md:w-60">{null}</Pencil>
    </div>
  );
}

function RoleBlock({ role, index, onActive }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);
  const Icon = role.icon;

  return (
    <div ref={ref} id={`rol-${role.id}`} className="flex scroll-mt-32 items-center py-10 lg:min-h-[78vh] lg:py-0">
      <motion.div
        initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
        className="w-full"
      >
        {/* Cartel de la puerta */}
        <p style={{ backgroundColor: role.tint }} className="mb-6 inline-flex -rotate-2 items-center gap-2.5 rounded-[6px] px-4 py-2.5 text-lg font-bold text-white shadow-[0_14px_24px_-12px_rgba(0,0,0,0.6)]">
          <Icon aria-hidden className="h-5 w-5" /> {role.role}
        </p>
        <h3 className="mb-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-zinc-900 dark:text-white md:text-[2.75rem]">{role.title}</h3>
        <p className="mb-6 text-base leading-relaxed text-zinc-700 dark:text-zinc-300 md:text-lg">{role.text}</p>
        <ul className="space-y-3">
          {role.bullets.map((b, i) => (
            <li key={b} className="flex items-center gap-3 font-bold text-zinc-900 dark:text-white">
              <span className="relative h-5 w-5 shrink-0 rounded-[4px] border-2 border-zinc-400 dark:border-zinc-500">
                <Chalk viewBox="0 0 24 24" d="M3 12l6 8L23 0" color={role.tint} width={4.5} delay={0.3 + i * 0.18} duration={0.3} className="absolute -left-0.5 -top-2 h-6 w-7" />
              </span>
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-9 lg:hidden"><Desk role={role} /></div>
      </motion.div>
    </div>
  );
}

export function RolesSection() {
  const [active, setActive] = useState(0);
  const current = roles[active];

  const goTo = (i) => {
    document.getElementById(`rol-${roles[i].id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section className="relative py-20 md:py-28">
      <div className="container-custom">
        <SectionHeading
          title={[{ text: 'Cada persona de tu comunidad' }, { text: 'gana tiempo.', className: 'text-brand-gradient' }]}
          subtitle="NODOS no es un sistema más: es el lugar donde docentes, familias, directivos y administración trabajan sobre la misma información."
          className="mb-10 md:mb-6"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            {roles.map((role, i) => (
              <RoleBlock key={role.id} role={role} index={i} onActive={setActive} />
            ))}
          </div>

          {/* Sticky preview (desktop) */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-0 flex h-screen items-center py-24">
              <Reveal className="w-full">
                {/* Separadores por actor */}
                <div className="flex items-end gap-1.5 px-8">
                  {roles.map((r, i) => (
                    <button
                      key={r.id}
                      type="button"
                      aria-pressed={active === i}
                      onClick={() => goTo(i)}
                      style={{ backgroundColor: r.tint }}
                      className={cn(
                        'flex-1 rounded-t-xl px-2 text-sm font-bold text-white transition-[padding,filter] duration-300 xl:text-base',
                        active === i ? 'pb-4 pt-3.5' : 'pb-2.5 pt-2.5 brightness-90 hover:pb-3.5 hover:brightness-100',
                      )}
                    >
                      {r.role}
                    </button>
                  ))}
                </div>
                <Desk role={current} animated />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
