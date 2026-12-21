import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/*
 * "Nuestra historia": un micro escolar que avanza con el scroll y frena en cada
 * parada. El micro queda quieto en el centro; lo que se mueve es el paisaje.
 */
const stops = [
  { year: '2021', title: 'El Origen', event: 'Nace NODOS con la visión de digitalizar aulas locales.', color: '#E52625' },
  { year: '2023', title: 'Validación B2B', event: 'Alcanzamos las primeras 100 instituciones privadas y lanzamos la App Móvil.', color: '#0672D6' },
  { year: '2024', title: 'Reconocimiento Nacional', event: 'Premio a la Excelencia en la Competencia Nacional de Equipos de Innovación.', color: '#1f7a4d' },
  { year: '2025', title: 'Escalabilidad B2G', event: '2do Puesto en Emprendedor Argentino. Expansión a gestión gubernamental.', color: '#8a4fbf' },
];
const LAST = stops.length - 1;
// Scroll -> parada, con un descanso en cada una
const SCROLL = [0, 0.08, 0.28, 0.38, 0.58, 0.68, 0.9, 1];
const STOP = [0, 0, 1, 1, 2, 2, 3, 3];

function Wheel({ cx, rotate }) {
  return (
    <motion.g style={{ rotate, transformOrigin: `${cx}px 128px`, transformBox: 'view-box' }}>
      <circle cx={cx} cy="128" r="22" fill="#27272a" /><circle cx={cx} cy="128" r="11" fill="#d4d4d8" />
      {[0, 60, 120].map((a) => <path key={a} d={`M${cx - 10} 128h20`} stroke="#52525b" strokeWidth="3" transform={`rotate(${a} ${cx} 128)`} />)}
    </motion.g>
  );
}

function Bus({ rotate }) {
  const kids = [['#2a1d16', '#c98b62'], ['#b0702e', '#f3cba9'], ['#1d1a1a', '#a56a43'], ['#5a3420', '#eab892']];
  return (
    <motion.svg viewBox="0 0 330 152" animate={{ y: [0, -2.5, 0] }} transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut' }} className="w-[220px] overflow-visible drop-shadow-[0_18px_10px_rgba(0,0,0,0.35)] md:w-[330px]">
      <path d="M8 44A26 26 0 0 1 34 18h196a30 30 0 0 1 24 12l26 36 34 8a12 12 0 0 1 10 12v38a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6Z" fill="#f7931e" />
      <path d="M8 44A26 26 0 0 1 34 18h196a30 30 0 0 1 24 12H14c-4 4-6 9-6 14Z" fill="#fffdf8" />
      {kids.map(([hair, skin], i) => {
        const x = 24 + i * 47;
        return (
          <g key={hair}>
            <rect x={x} y="38" width="39" height="32" rx="5" fill="#cfe8f8" />
            <circle cx={x + 19} cy="58" r="9" fill={skin} /><path d={`M${x + 9} 58a10 10 0 0 1 20 0c-5-5-15-5-20 0Z`} fill={hair} />
            <path d={`M${x + 8} 70a11 8 0 0 1 22 0Z`} fill="#fff" />
            <path d={`M${x + 15} 61q4 3 8 0`} stroke="#2b211b" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <path d="M214 38h18a14 14 0 0 1 11 6l19 26h-48Z" fill="#cfe8f8" /><circle cx="232" cy="58" r="9" fill="#eab892" /><path d="M222 57a10 10 0 0 1 20 0Z" fill="#3b2a20" />
      <path d="M8 82h306v7H8z" fill="#fffdf8" />
      <text x="101" y="113" fontSize="18" fontWeight="700" letterSpacing="2.5" fill="#7a3b00">ESCOLARES</text>
      <rect x="312" y="92" width="11" height="14" rx="4" fill="#fff3b8" /><rect x="6" y="94" width="7" height="13" rx="2" fill="#E52625" /><path d="M2 124h326v7H2z" fill="#52525b" />
      <Wheel cx={72} rotate={rotate} /><Wheel cx={258} rotate={rotate} />
    </motion.svg>
  );
}

function Tree({ left, size = 1 }) {
  return (
    <svg aria-hidden viewBox="0 0 80 130" style={{ left, width: 80 * size }} className="absolute bottom-0">
      <path d="M36 70h9v60h-9z" fill="#8a5a32" /><circle cx="40" cy="42" r="34" fill="#3d9a5f" /><circle cx="24" cy="58" r="22" fill="#348654" /><circle cx="58" cy="58" r="21" fill="#48ab6d" />
    </svg>
  );
}

function SmallSchool({ left, color }) {
  return (
    <svg aria-hidden viewBox="0 0 150 110" style={{ left }} className="absolute bottom-0 w-[150px]">
      <path d="M0 46h150v64H0z" fill="#f7ecd9" /><path d="M-4 46 75 8l79 38Z" fill={color} /><circle cx="75" cy="34" r="8" fill="#fff" />
      <path d="M64 78h22v32H64z" fill="#7d5028" />{[12, 38, 96, 122].map((x) => <rect key={x} x={x} y="60" width="16" height="20" fill="#8cc5ee" />)}
    </svg>
  );
}

export function BusTimeline() {
  const ref = useRef(null);
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const step = w < 768 ? w * 0.95 : Math.max(820, w * 0.72);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const at = useSpring(useTransform(scrollYProgress, SCROLL, STOP), { stiffness: 70, damping: 20, restDelta: 0.0005 });
  const x = useTransform(at, (v) => -v * step);
  const hills = useTransform(at, (v) => -v * step * 0.25);
  const wheel = useTransform(at, (v) => (v * step) / 0.5);

  return (
    <section ref={ref} className="relative h-[420vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-gradient-to-b from-[#8fcbf2] via-[#cfe8f8] to-[#f3f8ee] dark:from-[#0a1230] dark:via-[#13204a] dark:to-[#26386e]">
        <h2 className="absolute inset-x-0 top-20 z-10 px-4 text-center text-[2.35rem] font-bold tracking-[-0.035em] text-zinc-900 dark:text-white sm:text-5xl md:top-[6.5rem] md:text-6xl">Nuestra historia</h2>

        {/* Sierras, más lentas */}
        <motion.svg aria-hidden viewBox="0 0 2400 300" preserveAspectRatio="none" style={{ x: hills }} className="absolute bottom-[21%] left-[-10%] h-[38%] w-[240%] max-w-none">
          <path d="M0 300V170Q200 40 420 160T860 120t420 50 420-90 420 90 280-40V300Z" fill="#a9d3b5" className="dark:fill-[#2c4a6e]" />
          <path d="M0 300V230Q260 130 520 220t520-30 520 40 520-50 320 30V300Z" fill="#83bf93" className="dark:fill-[#27435c]" />
        </motion.svg>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[23%] bg-gradient-to-b from-[#6fbf73] to-[#4c9f58] dark:from-[#23553a] dark:to-[#173c29]" />

        {/* El mundo que pasa */}
        <motion.ol style={{ x }} className="absolute inset-x-0 bottom-[19%] top-0">
          {stops.map((s, i) => (
            <li key={s.year} style={{ left: w / 2 + i * step }} className="absolute bottom-0 w-[84vw] max-w-[30rem] -translate-x-1/2">
              {/* Cartel de la parada */}
              <div className="relative z-10 rounded-[10px] bg-[#fffdf8] p-2 text-zinc-900 shadow-[0_24px_40px_-18px_rgba(20,40,60,0.6)]">
                <div style={{ borderColor: s.color }} className="rounded-[6px] border-[3px] px-5 pb-5 pt-4 sm:px-7 sm:pb-6">
                  <p style={{ color: s.color }} className="text-6xl font-bold leading-none tracking-[-0.05em] sm:text-7xl">{s.year}</p>
                  <h3 className="mb-1.5 mt-2 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{s.title}</h3>
                  <p className="text-base leading-relaxed text-zinc-700 sm:text-lg">{s.event}</p>
                </div>
              </div>
              <div aria-hidden className="mx-auto flex h-[19vh] w-1/2 justify-between"><span className="w-2.5 bg-gradient-to-r from-zinc-300 to-zinc-500" /><span className="w-2.5 bg-gradient-to-r from-zinc-300 to-zinc-500" /></div>
            </li>
          ))}
          <li aria-hidden className="contents">
            {stops.slice(0, LAST).map((s, i) => (
              <React.Fragment key={s.year}>
                <Tree left={w / 2 + (i + 0.5) * step - 130} size={1.3} />
                <SmallSchool left={w / 2 + (i + 0.5) * step - 40} color={stops[i + 1].color} />
                <Tree left={w / 2 + (i + 0.5) * step + 120} />
              </React.Fragment>
            ))}
          </li>
        </motion.ol>

        {/* Ruta */}
        <div aria-hidden className="absolute inset-x-0 bottom-[5%] h-[15%] overflow-hidden border-y-4 border-[#d6d3cb] bg-[#55585f] dark:border-[#6a6d80] dark:bg-[#33364a]">
          <motion.div style={{ x, width: LAST * step + w * 2 }} className="absolute left-0 top-1/2 h-1.5 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#ffe27a_0_46px,transparent_46px_92px)]" />
        </div>
        <div aria-hidden className="absolute bottom-[11.5%] left-1/2 z-20 -translate-x-1/2"><Bus rotate={wheel} /></div>

        {/* Avance */}
        <div aria-hidden className="absolute inset-x-0 bottom-[1.6%] z-20 flex justify-center gap-2.5">
          {stops.map((s, i) => <Dot key={s.year} i={i} at={at} color={s.color} />)}
        </div>
      </div>
    </section>
  );
}

function Dot({ i, at, color }) {
  const width = useTransform(at, (v) => 10 + 26 * Math.max(0, 1 - Math.abs(v - i)));
  return <motion.span style={{ width, backgroundColor: color }} className="h-2.5 rounded-full ring-2 ring-white" />;
}
