import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { cn } from '@/lib/utils';

export const EASE_OUT = [0.22, 1, 0.36, 1];

/* -------------------------------------------------------------------------- */
/* Reveal: fade + rise + unblur when scrolled into view                       */
/* -------------------------------------------------------------------------- */
export function Reveal({ children, className, delay = 0, y = 40, blur = true, once = true, as = 'div', ...props }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, filter: blur ? 'blur(10px)' : 'blur(0px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, margin: '-80px 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT }}
      {...props}
    >
      {children}
    </Comp>
  );
}

/* Stagger container + item for lists / grids */
export function Stagger({ children, className, stagger = 0.1, delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem = {
  hidden: { opacity: 0, y: 36, scale: 0.97, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE_OUT } },
};

export function StaggerItem({ children, className, ...props }) {
  return (
    <motion.div className={className} variants={staggerItem} {...props}>
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* SplitText: word-by-word masked reveal.                                     */
/* `segments` = [{ text, className }, { br: true }, ...]                      */
/* -------------------------------------------------------------------------- */
export function SplitText({ segments, className, delay = 0, stagger = 0.06, as = 'h1', animateOnMount = false }) {
  const Comp = motion[as];
  let wordIndex = 0;

  const trigger = animateOnMount
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-60px 0px' } };

  return (
    <Comp className={className} {...trigger} aria-label={segments.map((s) => s.text || ' ').join(' ')}>
      {segments.map((seg, si) => {
        if (seg.br) return <br key={`br-${si}`} className={seg.className} />;
        return seg.text.split(' ').map((word, wi) => {
          const i = wordIndex++;
          return (
            <span
              key={`${si}-${wi}`}
              aria-hidden
              className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] mr-[0.24em] last:mr-0"
            >
              <motion.span
                className={cn('inline-block will-change-transform', seg.className)}
                variants={{
                  hidden: { y: '110%', rotate: 6, opacity: 0 },
                  show: {
                    y: '0%',
                    rotate: 0,
                    opacity: 1,
                    transition: { duration: 0.9, ease: EASE_OUT, delay: delay + i * stagger },
                  },
                }}
              >
                {word}
              </motion.span>
            </span>
          );
        });
      })}
    </Comp>
  );
}

/* -------------------------------------------------------------------------- */
/* Counter: animates the numeric part of strings like "500k+", "1.200+", "-40%" */
/* -------------------------------------------------------------------------- */
function parseCounter(value) {
  const match = String(value).match(/^(\D*?)(\d[\d.,]*)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const thousandsDot = /^\d{1,3}(\.\d{3})+$/.test(numStr);
  if (thousandsDot) {
    return { prefix, suffix, target: Number(numStr.replace(/\./g, '')), decimals: 0, thousandsDot: true };
  }
  const normalized = numStr.replace(',', '.');
  const decimals = normalized.includes('.') ? normalized.split('.')[1].length : 0;
  return { prefix, suffix, target: Number(normalized), decimals, thousandsDot: false };
}

export function Counter({ value, className, duration = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px 0px' });
  const reduce = useReducedMotion();
  const parsed = parseCounter(value);
  const [display, setDisplay] = useState(() => (parsed && !reduce ? format(parsed, 0) : value));

  function format(p, n) {
    const num = p.thousandsDot
      ? Math.round(n).toLocaleString('es-AR')
      : n.toFixed(p.decimals);
    return `${p.prefix}${num}${p.suffix}`;
  }

  useEffect(() => {
    if (!parsed || !inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, parsed.target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(format(parsed, v)),
      onComplete: () => setDisplay(value),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {display}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Magnetic: element drifts toward the cursor                                 */
/* -------------------------------------------------------------------------- */
export function Magnetic({ children, strength = 0.3, className }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* GlassCard: glass surface + cursor spotlight + optional 3D tilt             */
/* -------------------------------------------------------------------------- */
export function GlassCard({ children, className, tilt = true, tiltMax = 7, strong = false, edge = true, as = 'div', ...props }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [tiltMax, -tiltMax]), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-tiltMax, tiltMax]), { stiffness: 180, damping: 18 });
  const Comp = motion[as];

  const onMove = (e) => {
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    el.style.setProperty('--mx', `${nx * 100}%`);
    el.style.setProperty('--my', `${ny * 100}%`);
    px.set(nx);
    py.set(ny);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const useTilt = tilt && !reduce;

  return (
    <Comp
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={useTilt ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      className={cn(strong ? 'glass-strong' : 'glass', edge && 'glass-edge', 'spotlight rounded-3xl', className)}
      {...props}
    >
      {children}
    </Comp>
  );
}

/* -------------------------------------------------------------------------- */
/* Marquee: infinite horizontal loop                                          */
/* -------------------------------------------------------------------------- */
export function Marquee({ children, className, duration = 40, reverse = false }) {
  return (
    <div className={cn('group relative flex overflow-hidden mask-fade-edges', className)}>
      <div
        className="flex w-max shrink-0 animate-marquee gap-4 pr-4 group-hover:[animation-play-state:paused]"
        style={{ '--marquee-duration': `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {children}
        <div aria-hidden className="contents">{children}</div>
      </div>
    </div>
  );
}
