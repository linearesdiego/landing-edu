import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  MessageCircle, FileSpreadsheet, NotebookPen, Receipt, ClipboardList, FolderOpen,
  Smartphone, BookOpen, MessageSquare, CreditCard, FileCheck, LayoutDashboard,
} from 'lucide-react';
import { EASE_OUT } from '@/components/motion/primitives.jsx';
import { cn } from '@/lib/utils';

const LOGO = 'https://horizons-cdn.hostinger.com/ebbd5de2-ce81-46f3-946e-0b86c4fb947d/242c0ab5ae58fae0822b3c26d6d2c71d.png';

// Cada herramienta aislada se transforma en un módulo de NODOS
const pairs = [
  { before: 'Grupos de WhatsApp', beforeIcon: MessageCircle, after: 'Comunicación oficial', afterIcon: Smartphone, scatter: [-0.36, -0.3, -8] },
  { before: 'Planillas de Excel', beforeIcon: FileSpreadsheet, after: 'Libretas digitales', afterIcon: BookOpen, scatter: [0.34, -0.34, 7] },
  { before: 'Cuadernos en papel', beforeIcon: NotebookPen, after: 'Cuaderno digital', afterIcon: MessageSquare, scatter: [0.4, 0.06, -5] },
  { before: 'Cobros por separado', beforeIcon: Receipt, after: 'Cobranza integrada', afterIcon: CreditCard, scatter: [0.28, 0.36, 9] },
  { before: 'Inscripciones en papel', beforeIcon: ClipboardList, after: 'Inscripciones online', afterIcon: FileCheck, scatter: [-0.3, 0.38, 6] },
  { before: 'Datos dispersos', beforeIcon: FolderOpen, after: 'Dashboard en tiempo real', afterIcon: LayoutDashboard, scatter: [-0.42, 0.04, -7] },
];

const SCRAPS = ['bg-[#ffe27a]', 'bg-white', 'bg-[#ffc9c6]', 'bg-[#cfe6fb]', 'bg-[#fffdf8]', 'bg-[#cdebd8]'];

// Mobile: two columns + top/bottom so wide labels never overlap
const mobileSlots = [[0, -0.36], [0.25, -0.17], [0.25, 0.17], [0, 0.4], [-0.25, 0.17], [-0.25, -0.17]];

function orbitPos(i, size) {
  if (size.w < 640) {
    const [fx, fy] = mobileSlots[i];
    return [fx * size.w, fy * size.h];
  }
  const angle = ((-90 + i * 60) * Math.PI) / 180;
  const rx = size.w * 0.33;
  const ry = size.h * 0.33;
  return [Math.cos(angle) * rx, Math.sin(angle) * ry];
}

function HubChip({ pair, index, p, size }) {
  const [ox, oy] = orbitPos(index, size);
  const [sx, sy, sr] = pair.scatter;
  const spread = size.w < 640 ? 0.6 : 1; // en celular, que no se salgan del borde
  const x = useTransform(p, [0.12, 0.5], [sx * spread * size.w, ox]);
  const y = useTransform(p, [0.12, 0.5], [sy * size.h, oy]);
  const rotate = useTransform(p, [0.12, 0.5], [sr, 0]);
  const afterOpacity = useTransform(p, [0.5, 0.62], [0, 1]);
  const beforeOpacity = useTransform(p, [0.5, 0.62], [1, 0]);
  const BeforeIcon = pair.beforeIcon;
  const AfterIcon = pair.afterIcon;

  return (
    <motion.div style={{ x, y, rotate }} className="absolute left-1/2 top-1/2 z-10">
      <div className="-translate-x-1/2 -translate-y-1/2">
        <div className="grid">
          {/* Before: herramienta suelta */}
          <motion.div
            style={{ opacity: beforeOpacity }}
            className={cn('flex items-center justify-center gap-2 whitespace-nowrap rounded-[4px] px-2.5 py-2.5 font-hand text-base font-bold leading-none text-zinc-900 shadow-[0_16px_26px_-12px_rgba(60,30,10,0.55)] [grid-area:1/1] sm:px-5 sm:py-4 sm:text-2xl', SCRAPS[index % SCRAPS.length])}
          >
            <BeforeIcon className="h-4 w-4 shrink-0" />
            {pair.before}
          </motion.div>
          {/* After: módulo NODOS */}
          <motion.div
            style={{ opacity: afterOpacity }}
            className="relative flex items-center justify-center gap-2 whitespace-nowrap rounded-[5px] bg-[#fffdf8] px-2.5 py-2.5 text-xs font-bold text-zinc-900 shadow-[0_18px_30px_-12px_rgba(60,30,10,0.6)] [grid-area:1/1] sm:px-5 sm:py-4 sm:text-base"
          >
            <span className="absolute -top-1.5 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff8a86,#E52625_45%,#861818)] shadow-[0_3px_4px_rgba(0,0,0,0.4)]" />
            <AfterIcon className="h-4 w-4 shrink-0 text-brand sm:h-5 sm:w-5" />
            {pair.after}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function HubLine({ index, p, size }) {
  const [ox, oy] = orbitPos(index, size);
  const cx = size.w / 2;
  const cy = size.h / 2;
  const d = `M${cx} ${cy} L${cx + ox} ${cy + oy}`;
  const pathLength = useTransform(p, [0.55, 0.78], [0, 1]);
  const opacity = useTransform(p, [0.54, 0.56], [0, 1]);
  return <motion.path d={d} stroke="#E52625" strokeWidth="3" strokeLinecap="round" fill="none" style={{ pathLength, opacity }} />;
}

export function HubSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const [size, setSize] = useState({ w: 1000, h: 560 });
  const [connected, setConnected] = useState(false);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.0005 });

  const coreScale = useTransform(p, [0.4, 0.6], [0.4, 1]);
  const coreOpacity = useTransform(p, [0.4, 0.55], [0, 1]);
  const ringScale = useTransform(p, [0.55, 1], [0.6, 1.4]);
  const glowOpacity = useTransform(p, [0.5, 0.8], [0, 1]);

  useMotionValueEvent(p, 'change', (v) => setConnected(v > 0.52));

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: width, h: height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section id="ecosistema" ref={sectionRef} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pt-24 md:pt-28">
        {/* Heading that flips from problem to solution */}
        <div className="container-custom relative z-20 w-full text-center">
          <div className="relative mx-auto h-[7.5rem] max-w-3xl sm:h-[8.5rem] md:h-[9.5rem]">
            {[
              { key: 'before', title: 'Herramientas aisladas, información', highlight: 'dispersa.', text: 'Grupos de chat, planillas y papeles que no se hablan entre sí.' },
              { key: 'after', title: 'Todo conectado en un solo', highlight: 'ecosistema.', text: 'Cada proceso de tu institución, integrado en una única plataforma.' },
            ].map((s) => {
              const visible = (s.key === 'after') === connected;
              return (
                <motion.div
                  key={s.key}
                  initial={false}
                  animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : s.key === 'after' ? 24 : -24, filter: visible ? 'blur(0px)' : 'blur(8px)' }}
                  transition={{ duration: 0.6, ease: EASE_OUT }}
                  className="absolute inset-x-0 top-0"
                  aria-hidden={!visible}
                >
                  <h2 className="text-2xl font-bold leading-tight tracking-[-0.03em] text-zinc-900 dark:text-white sm:text-4xl md:text-5xl">
                    {s.title}{' '}
                    <span className={s.key === 'after' ? 'text-brand-gradient' : 'text-zinc-400 dark:text-zinc-500'}>{s.highlight}</span>
                  </h2>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 md:text-lg">{s.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Stage */}
        <div className="flex flex-1 px-4 sm:px-6 lg:px-8">
        <div ref={stageRef} className="relative mx-auto w-full max-w-6xl">
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox={`0 0 ${size.w} ${size.h}`}>
            {pairs.map((_, i) => (
              <HubLine key={i} index={i} p={p} size={size} />
            ))}
          </svg>

          {/* Core */}
          <motion.div style={{ opacity: glowOpacity }} className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/30 blur-[80px]" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <motion.div style={{ scale: ringScale, opacity: glowOpacity }} className="h-40 w-40 rounded-full border border-brand/30 md:h-56 md:w-56" />
          </div>
          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <motion.div style={{ scale: coreScale, opacity: coreOpacity }}>
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-brand bg-[#fffdf8] shadow-[0_20px_40px_-15px_rgba(120,15,15,0.6)] md:h-32 md:w-32">
                <span className="absolute inset-0 rounded-full bg-brand/20 animate-ping-soft" />
                <img src={LOGO} alt="NODOS" className="relative w-16 object-contain md:w-20" />
              </div>
            </motion.div>
          </div>

          {pairs.map((pair, i) => (
            <HubChip key={pair.before} pair={pair} index={i} p={p} size={size} />
          ))}
        </div>
        </div>

        {/* Progress hint */}
        <div className="container-custom w-full pb-6 md:pb-8">
          <div className="mx-auto h-1 w-40 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
            <motion.div style={{ scaleX: p }} className="h-full origin-left rounded-full bg-gradient-to-r from-brand-dark to-brand" />
          </div>
        </div>
      </div>
    </section>
  );
}
