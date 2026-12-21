import React from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCircle2, CreditCard, FileText, MessageSquare, TrendingUp } from 'lucide-react';
import { EASE_OUT } from '@/components/motion/primitives.jsx';
import { cn } from '@/lib/utils';

/*
 * Vistas de producto animadas (mock UI ilustrativo).
 * Los nombres y cifras son de ejemplo: reemplazables por capturas reales.
 */

const rowAnim = (i) => ({
  initial: { opacity: 0, x: -16 },
  animate: { opacity: 1, x: 0 },
  transition: { delay: 0.15 + i * 0.08, duration: 0.5, ease: EASE_OUT },
});

export function PreviewAcademic({ color = 'from-brand-dark to-brand' }) {
  const rows = [
    ['Sofía M.', '9', 'Presente'],
    ['Tomás R.', '8', 'Presente'],
    ['Valentina G.', '10', 'Tarde'],
    ['Lucas P.', '7', 'Presente'],
    ['Martina L.', '9', 'Ausente'],
  ];
  const status = {
    Presente: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    Tarde: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    Ausente: 'bg-red-500/15 text-red-600 dark:text-red-400',
  };
  return (
    <div className="space-y-2">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="font-bold text-zinc-900 dark:text-white">Libreta · 3° A — Matemática</p>
        <span className={cn('shrink-0 rounded-full bg-gradient-to-r px-3 py-1 text-xs font-bold text-white', color)}>Publicar notas</span>
      </div>
      {rows.map(([n, g, s], i) => (
        <motion.div key={n} {...rowAnim(i)} className="glass flex items-center justify-between rounded-xl px-4 py-2.5 text-sm">
          <span className="font-medium text-zinc-800 dark:text-zinc-200">{n}</span>
          <div className="flex items-center gap-3">
            <span className={cn('rounded-md px-2 py-0.5 text-[11px] font-bold', status[s])}>{s}</span>
            <span className="w-6 text-right font-bold text-zinc-900 dark:text-white">{g}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function PreviewCommunity({ color = 'from-orange-400 to-amber-500' }) {
  const msgs = [
    { icon: Bell, t: 'Comunicado oficial', d: 'Reunión de padres el jueves 18 h' },
    { icon: FileText, t: 'Inscripción recibida', d: 'Nivel Inicial · Sala de 5' },
    { icon: MessageSquare, t: 'Cuaderno digital', d: 'Nota firmada por el tutor' },
    { icon: CheckCircle2, t: 'Autorización', d: 'Salida educativa confirmada' },
  ];
  return (
    <div className="grid grid-cols-5 gap-4">
      <div className="col-span-5 space-y-2.5 sm:col-span-3">
        {msgs.map((m, i) => (
          <motion.div key={m.t} {...rowAnim(i)} className="glass flex items-center gap-3 rounded-xl p-3">
            <div className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white', color)}>
              <m.icon className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-zinc-900 dark:text-white">{m.t}</p>
              <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">{m.d}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: 4 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ delay: 0.3, duration: 0.7, ease: EASE_OUT }}
        className="col-span-2 hidden justify-center sm:flex"
      >
        <div className="glass-strong relative h-full w-full max-w-[170px] rounded-[1.75rem] p-2">
          <div className={cn('flex h-full flex-col gap-2 rounded-[1.4rem] bg-gradient-to-b p-3 opacity-90', color)}>
            <div className="mx-auto mb-1 h-1.5 w-10 rounded-full bg-white/50" />
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.5 }}
                className="rounded-xl bg-white/25 p-2 backdrop-blur"
              >
                <div className="mb-1 h-1.5 w-3/4 rounded-full bg-white/80" />
                <div className="h-1.5 w-1/2 rounded-full bg-white/50" />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function PreviewDirective({ color = 'from-emerald-400 to-teal-500' }) {
  const bars = [52, 68, 61, 80, 74, 88, 92];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {[['Presentismo', '94%'], ['Rendimiento', '8,1'], ['Alertas', '3']].map(([k, v], i) => (
          <motion.div key={k} {...rowAnim(i)} className="glass rounded-xl p-3">
            <p className="truncate text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{k}</p>
            <p className="text-2xl font-bold text-zinc-900 dark:text-white">{v}</p>
          </motion.div>
        ))}
      </div>
      <div className="glass rounded-xl p-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-bold text-zinc-900 dark:text-white">Evolución semanal</p>
          <TrendingUp className="h-4 w-4 text-emerald-500" />
        </div>
        <div className="flex h-36 items-end gap-2">
          {bars.map((b, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${b}%` }}
              transition={{ delay: 0.2 + i * 0.07, duration: 0.9, ease: EASE_OUT }}
              className={cn('flex-1 rounded-t-lg bg-gradient-to-t opacity-90', color)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function PreviewFinance({ color = 'from-blue-500 to-indigo-500' }) {
  const rows = [
    ['Cuota Marzo · Familia Pérez', 'Pagado'],
    ['Cuota Marzo · Familia Gómez', 'Pagado'],
    ['Matrícula 2026 · Familia Ruiz', 'Pendiente'],
    ['Cuota Febrero · Familia Díaz', 'Pagado'],
  ];
  return (
    <div className="space-y-4">
      <div className="glass flex items-center justify-between gap-4 rounded-xl p-4">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Cobranza del mes</p>
          <div className="mt-2 h-2.5 w-full max-w-[14rem] overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
            <motion.div initial={{ width: 0 }} animate={{ width: '78%' }} transition={{ duration: 1.3, ease: EASE_OUT, delay: 0.2 }} className={cn('h-full rounded-full bg-gradient-to-r', color)} />
          </div>
        </div>
        <CreditCard className="h-7 w-7 shrink-0 text-zinc-400" />
      </div>
      {rows.map(([t, s], i) => (
        <motion.div key={t} {...rowAnim(i)} className="glass flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm">
          <span className="truncate font-medium text-zinc-800 dark:text-zinc-200">{t}</span>
          <span className={cn('shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold', s === 'Pagado' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-amber-500/15 text-amber-600 dark:text-amber-400')}>{s}</span>
        </motion.div>
      ))}
    </div>
  );
}
