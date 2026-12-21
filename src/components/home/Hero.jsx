import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { BookOpen, GraduationCap, Pencil, Shapes } from 'lucide-react';
import { EASE_OUT, SplitText } from '@/components/motion/primitives.jsx';
import { GlassButton, GlowButton } from '@/components/motion/ui.jsx';
import { HeroNotebook } from './HeroNotebook.jsx';

const levels = [
  { icon: Shapes, label: 'Inicial' },
  { icon: Pencil, label: 'Primaria' },
  { icon: BookOpen, label: 'Secundaria' },
  { icon: GraduationCap, label: 'Terciario y universitario' },
];

/* Fondo: toma de dron de la escuela. Con "reducir movimiento" queda la imagen fija. */
function HeroVideo() {
  const reduce = useReducedMotion();
  const media = 'absolute inset-0 h-full w-full object-cover';
  return (
    <div
      aria-hidden
      className="absolute inset-0 bg-zinc-950 [mask-image:linear-gradient(#000_86%,transparent)] [-webkit-mask-image:linear-gradient(#000_86%,transparent)]"
    >
      {reduce ? (
        <img src="/videos/hero-home-poster.jpg" alt="" className={media} />
      ) : (
        <video autoPlay loop muted playsInline preload="auto" poster="/videos/hero-home-poster.jpg" className={media}>
          <source src="/videos/hero-home-720.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/videos/hero-home.mp4" type="video/mp4" />
        </video>
      )}
      {/* Oscurece del lado del texto y deja ver la escuela del otro */}
      <div className="absolute inset-0 bg-zinc-950/65 lg:bg-zinc-950/25" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-zinc-950/85 via-zinc-950/55 to-transparent lg:block" />
    </div>
  );
}

const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE_OUT },
});

export function Hero() {
  const ref = useRef(null);
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.75], [1, 0]);

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      // "dark" fijo: sobre el video el texto y el glass van siempre en su versión oscura
      className="dark relative flex min-h-[100svh] items-center overflow-hidden pb-28 pt-28 md:pt-32"
    >
      <HeroVideo />

      <div className="container-custom relative z-10 grid w-full items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <motion.div style={{ y: textY, opacity: textOpacity }}>
          <div className="mb-7 text-[3.4rem] leading-none sm:text-7xl md:text-8xl xl:text-[7.25rem]">
            <SplitText
              animateOnMount
              delay={0.2}
              stagger={0.1}
              segments={[
                { text: 'Tu escuela,' },
                { br: true },
                { text: 'conectada.', className: 'text-brand-gradient brand-gradient-on-dark' },
              ]}
              className="font-bold leading-[1.02] tracking-[-0.045em] text-white"
            />
            {/* Subrayado a mano, como tiza */}
            <svg aria-hidden viewBox="0 0 400 16" fill="none" preserveAspectRatio="none" className="mt-[0.06em] h-[0.12em] w-[4.6em]">
              <motion.path
                d="M4 10C70 3 150 4 215 7s130 3 181-3"
                stroke="#fff"
                strokeOpacity="0.85"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 1, duration: 0.9, ease: 'easeInOut' }}
              />
            </svg>
          </div>

          <motion.p {...rise(0.7)} className="mb-8 max-w-xl text-lg leading-relaxed text-zinc-100 md:text-xl">
            La plataforma educativa que une a docentes, familias y directivos. Notas, asistencia, comunicados, inscripciones y cuotas en un solo lugar.
          </motion.p>

          <motion.div {...rise(0.85)} className="mb-9 flex flex-col gap-3 sm:flex-row md:gap-4">
            <GlowButton to="/contacto#agendar" className="whitespace-nowrap lg:px-6 lg:text-base xl:px-8 xl:text-lg">Agendar demostración</GlowButton>
            <GlassButton to="/plataforma" className="whitespace-nowrap lg:px-6 lg:text-base xl:px-8 xl:text-lg">Explorar plataforma</GlassButton>
          </motion.div>

          <motion.ul {...rise(1)} aria-label="Niveles educativos" className="flex flex-wrap gap-x-6 gap-y-3">
            {levels.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-bold text-zinc-100 md:text-base">
                <Icon aria-hidden className="h-5 w-5 text-[#ff6b68]" /> {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <HeroNotebook mx={mx} my={my} />
      </div>
    </section>
  );
}
