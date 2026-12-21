import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { Bell, Check } from 'lucide-react';
import { EASE_OUT } from '@/components/motion/primitives.jsx';
import { cn } from '@/lib/utils';

/*
 * Hoja de libreta escolar: el guiño visual que dice "escuela" de un vistazo.
 * Nombres y notas son de ejemplo.
 */
const grades = [
  { subject: 'Matemática', grade: 9 },
  { subject: 'Lengua', grade: 8 },
  { subject: 'Ciencias Naturales', grade: 10, circled: true },
  { subject: 'Historia', grade: 9 },
];

const students = [
  { initials: 'SM', tint: 'from-brand-dark to-brand' },
  { initials: 'TR', tint: 'from-blue-500 to-indigo-500' },
  { initials: 'VG', tint: 'from-emerald-400 to-teal-500' },
  { initials: 'LP', tint: 'from-amber-400 to-orange-500' },
];

function Parallax({ mx, my, depth, className, children }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return <motion.div style={{ x, y }} className={className}>{children}</motion.div>;
}

function Chip({ delay, children, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: EASE_OUT }}
      className={cn('glass-strong glass-edge flex items-center gap-3 rounded-2xl p-3 pr-5', className)}
    >
      {children}
    </motion.div>
  );
}

export function HeroNotebook({ mx, my }) {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[400px] pb-16 pt-6">
      <Parallax mx={mx} my={my} depth={-18}>
        <motion.div
          initial={{ opacity: 0, y: 70, rotate: 9 }}
          animate={{ opacity: 1, y: 0, rotate: 2 }}
          transition={{ delay: 0.5, duration: 1.1, ease: EASE_OUT }}
          className="relative overflow-hidden rounded-2xl bg-[#fffdf8] pb-6 pl-14 pr-6 pt-6 text-zinc-900 shadow-[0_40px_90px_-25px_rgba(0,0,0,0.75)]"
        >
          {/* Renglones, margen rojo y agujeros de la hoja */}
          <div className="absolute inset-0 bg-[linear-gradient(transparent_43px,rgba(6,114,214,0.18)_43px)] [background-position:0_14px] [background-size:100%_44px]" />
          <div className="absolute inset-y-0 left-10 w-px bg-brand/50" />
          <div className="absolute inset-y-0 left-3.5 flex flex-col justify-around">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-3 w-3 rounded-full bg-zinc-900/75 shadow-inner" />
            ))}
          </div>

          <div className="relative">
            <div className="flex h-11 items-center justify-between">
              <p className="text-lg font-bold">Libreta digital</p>
              <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-bold text-white">2° trimestre</span>
            </div>
            <p className="flex h-11 items-center text-sm text-zinc-600">Sofía M. · 3° A</p>

            {grades.map((g, i) => (
              <motion.div
                key={g.subject}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.95 + i * 0.14, duration: 0.5, ease: EASE_OUT }}
                className="flex h-11 items-center justify-between"
              >
                <span className="text-base">{g.subject}</span>
                <span className="relative flex h-9 w-12 items-center justify-center text-xl font-bold">
                  {g.grade}
                  {g.circled && (
                    <svg viewBox="0 0 60 46" className="absolute -inset-1 h-11 w-14 overflow-visible" fill="none">
                      <motion.path
                        d="M44 8C32 1 12 4 6 17c-6 14 9 25 27 23 17-2 25-14 20-25C49 6 36 3 24 7"
                        stroke="#E52625"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ delay: 1.8, duration: 0.8, ease: 'easeInOut' }}
                      />
                    </svg>
                  )}
                </span>
              </motion.div>
            ))}

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.4, duration: 0.6 }}
              className="flex h-11 -rotate-2 items-center font-hand text-[1.7rem] font-bold text-brand"
            >
              ¡Excelente trabajo, Sofi!
            </motion.p>
          </div>
        </motion.div>
      </Parallax>

      <Parallax mx={mx} my={my} depth={34} className="absolute -top-3 right-0 sm:-right-6">
        <Chip delay={1.3}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white"><Bell className="h-4 w-4" /></span>
          <span>
            <span className="block text-sm font-bold text-white">Reunión de padres</span>
            <span className="block text-xs text-zinc-300">Jueves 18 h · Aviso enviado</span>
          </span>
        </Chip>
      </Parallax>

      <Parallax mx={mx} my={my} depth={46} className="absolute bottom-0 left-0 sm:-left-8">
        <Chip delay={1.5}>
          <span className="flex -space-x-2">
            {students.map((s) => (
              <span key={s.initials} className={cn('flex h-9 w-9 items-center justify-center rounded-full border-2 border-zinc-900 bg-gradient-to-br text-[11px] font-bold text-white', s.tint)}>
                {s.initials}
              </span>
            ))}
          </span>
          <span>
            <span className="flex items-center gap-1 text-sm font-bold text-white">Asistencia <Check className="h-4 w-4 text-emerald-400" /></span>
            <span className="block text-xs text-zinc-300">28 de 30 presentes</span>
          </span>
        </Chip>
      </Parallax>
    </div>
  );
}
