import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Check, CreditCard, LayoutDashboard, Users } from 'lucide-react';
import { Counter, Reveal } from '@/components/motion/primitives.jsx';
import { GlowButton } from '@/components/motion/ui.jsx';
import { inView } from '@/components/home/paper.jsx';

/* Gobierno: una lámina escolar colgada, con la red de escuelas de la jurisdicción */
const features = [
  {
    title: 'Gestión Académica',
    icon: BookOpen,
    description: 'Trazabilidad absoluta del alumno a nivel provincial. Centralizá normativas y unificá la base de datos de todas las escuelas.',
    bullets: ['Legajo Único del Alumno (LUA)', 'Trazabilidad de pases entre instituciones', 'Estadísticas de presentismo provincial', 'Emisión de títulos en Blockchain'],
  },
  {
    title: 'Gestión de Comunidad',
    icon: Users,
    description: 'Establecé un canal oficial y directo entre el Ministerio, las escuelas y todas las familias de la jurisdicción.',
    bullets: ['App con identidad visual gubernamental', 'Comunicados oficiales masivos', 'Inscripciones y sorteos centralizados', 'Módulo de asistencia social'],
  },
  {
    title: 'Gestión Directiva',
    icon: LayoutDashboard,
    description: 'Monitoreá la salud del sistema educativo. Tomá decisiones de política pública basadas en datos y estadísticas reales.',
    bullets: ['Índices de deserción escolar en vivo', 'Mapas de calor de rendimiento zonal', 'Monitoreo de infraestructura escolar', 'Exportación de reportes dinámicos (BI)'],
  },
  {
    title: 'Gestión Financiera',
    icon: CreditCard,
    description: 'Optimizá la asignación de recursos estatales, controlá los presupuestos y auditá la planta funcional en tiempo real.',
    bullets: ['Auditoría de cargos y horas (POF/POA)', 'Control de licencias médicas centralizado', 'Gestión de viandas y copa de leche', 'Transparencia en presupuestos escolares'],
  },
];

const schools = [[58, 70], [150, 34], [372, 40], [462, 96], [488, 214], [398, 292], [268, 318], [120, 296], [36, 196], [170, 130], [352, 132], [350, 226], [166, 226]];
const C = [260, 180];

/* Ministerio en el centro, una escuela en cada punta de la red */
function Network() {
  const reduce = useReducedMotion();
  return (
    <svg aria-hidden viewBox="0 0 520 350" className="w-full overflow-visible" fill="none">
      {schools.map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <motion.path
            d={`M${C[0]} ${C[1]} ${x} ${y}`}
            stroke="#fff"
            strokeOpacity="0.75"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={inView}
            transition={{ delay: 0.3 + i * 0.07, duration: 0.6 }}
          />
          {!reduce && (
            <circle r="4" fill="#ffe27a">
              <animateMotion dur={`${2.4 + (i % 4) * 0.5}s`} begin={`${1.5 + i * 0.2}s`} repeatCount="indefinite" path={i % 2 ? `M${C[0]} ${C[1]} ${x} ${y}` : `M${x} ${y} ${C[0]} ${C[1]}`} />
            </circle>
          )}
          <motion.g initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={inView} transition={{ delay: 0.75 + i * 0.07, type: 'spring', stiffness: 240, damping: 14 }}>
            <path d={`M${x - 19} ${y - 4} ${x} ${y - 19}l19 15Z`} fill="#E52625" />
            <rect x={x - 15} y={y - 5} width="30" height="21" fill="#fffdf8" />
            <path d={`M${x - 4} ${y + 16}v-10h8v10Z`} fill="#0558A8" /><path d={`M${x - 11} ${y}h5v5h-5zM${x + 6} ${y}h5v5h-5z`} fill="#0672D6" />
          </motion.g>
        </g>
      ))}
      {/* Ministerio */}
      <circle cx={C[0]} cy={C[1]} r="54" fill="#0558A8" stroke="#fff" strokeWidth="3" />
      <path d={`M${C[0] - 34} ${C[1] - 10} ${C[0]} ${C[1] - 33}l34 23Z`} fill="#fffdf8" />
      <path d={`M${C[0] - 34} ${C[1] + 24}h68v8h-68zM${C[0] - 29} ${C[1] - 6}h9v28h-9zM${C[0] - 12} ${C[1] - 6}h9v28h-9zM${C[0] + 4} ${C[1] - 6}h9v28h-9zM${C[0] + 21} ${C[1] - 6}h9v28h-9z`} fill="#fffdf8" />
    </svg>
  );
}

const Rod = () => (
  <div aria-hidden className="relative z-10 mx-[-0.35rem] h-6 rounded-full bg-gradient-to-b from-[#c99459] via-[#8f5d2c] to-[#5c3815] shadow-[0_10px_14px_-5px_rgba(0,0,0,0.5)] md:mx-[-0.9rem] md:h-7" />
);

export function GovChart() {
  return (
    <section id="gobierno" className="overflow-hidden px-5 py-16 md:px-10 md:py-24">
      <Reveal y={60} blur={false} className="relative mx-auto max-w-[1280px]">
        {/* Cordel y clavo */}
        <svg aria-hidden viewBox="0 0 400 70" preserveAspectRatio="none" className="mx-auto block h-14 w-3/5 text-zinc-500 dark:text-zinc-400 md:h-20"><path d="M0 70 200 4 400 70" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>
        <span aria-hidden className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#8d8d96_60%,#52525b)] shadow-md" />
        <Rod />
        <div className="-my-2 bg-[#0663ba] bg-[linear-gradient(90deg,rgba(0,0,0,0.22),transparent_6%_94%,rgba(0,0,0,0.22)),linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[length:100%_100%,36px_36px,36px_36px] px-5 py-14 text-white shadow-[0_45px_80px_-35px_rgba(2,40,90,0.9)] sm:px-10 md:px-16 md:py-20">
          <div className="mb-14 grid items-center gap-10 lg:mb-16 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="mb-6 text-[2.35rem] font-bold leading-[1.06] tracking-[-0.035em] sm:text-5xl md:text-6xl">Gestión educativa a escala provincial y nacional.</h2>
              <p className="mb-8 max-w-xl text-base leading-relaxed text-white/90 md:text-xl">
                Los mismos módulos, pensados para un Ministerio: una única base de datos para todas las escuelas de la jurisdicción y un canal directo con cada familia.
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
                <GlowButton to="/contacto?tipo=gobierno#mensaje" tone="light" className="whitespace-nowrap px-6 sm:px-8">Contactar equipo B2G</GlowButton>
                <p className="flex items-center gap-3 font-bold leading-tight">
                  <span className="text-4xl tracking-tight text-[#ffe27a] md:text-5xl"><Counter value="1.200+" /></span> Escuelas<br />conectadas
                </p>
              </div>
            </div>
            <Network />
          </div>

          <div className="grid border-white/45 md:grid-cols-2 [&>*]:border-white/45">
            {features.map((f, i) => (
              <div key={f.title} className={`border-t-2 border-dashed py-8 md:py-10 ${i % 2 ? 'md:border-l-2 md:pl-10' : 'md:pr-10'}`}>
                <h3 className="mb-3 flex items-center gap-3 text-2xl font-bold tracking-tight"><f.icon aria-hidden className="h-7 w-7 text-[#ffe27a]" /> {f.title}</h3>
                <p className="mb-5 leading-relaxed text-white/90">{f.description}</p>
                <ul className="grid gap-x-5 gap-y-2.5 xl:grid-cols-2">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm font-bold md:text-base"><Check aria-hidden strokeWidth={3} className="mt-1 h-4 w-4 shrink-0 text-[#ffe27a]" /> {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <Rod />
      </Reveal>
    </section>
  );
}
