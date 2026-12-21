import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext.jsx';

/* -------------------------------------------------------------------------- */
/* AuroraBackground: fixed, drifting colour fields that the glass blurs over  */
/* -------------------------------------------------------------------------- */
export function AuroraBackground() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const x = useSpring(mx, { stiffness: 40, damping: 20 });
  const y = useSpring(my, { stiffness: 40, damping: 20 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e) => {
      mx.set(e.clientX - 300);
      my.set(e.clientY - 300);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mx, my, reduce]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Drifting colour fields */}
      <div className="absolute -top-[20vh] -left-[15vw] h-[75vh] w-[75vh] rounded-full animate-blob-a opacity-60 dark:opacity-50 bg-[radial-gradient(circle_at_center,rgba(229,38,37,0.55),transparent_65%)]" />
      <div className="absolute top-[30vh] -right-[20vw] h-[80vh] w-[80vh] rounded-full animate-blob-b opacity-55 dark:opacity-40 bg-[radial-gradient(circle_at_center,rgba(178,29,29,0.5),transparent_65%)]" />
      <div className="absolute -bottom-[25vh] left-[20vw] h-[70vh] w-[70vh] rounded-full animate-blob-c opacity-40 dark:opacity-35 bg-[radial-gradient(circle_at_center,rgba(229,38,37,0.42),transparent_65%)]" />
      <div className="absolute top-[5vh] left-[45vw] h-[50vh] w-[50vh] rounded-full animate-blob-b opacity-25 dark:opacity-30 bg-[radial-gradient(circle_at_center,rgba(6,114,214,0.35),transparent_65%)]" />

      {/* Cursor-follow glow */}
      <motion.div
        style={{ x, y }}
        className="absolute left-0 top-0 h-[600px] w-[600px] rounded-full opacity-40 dark:opacity-30 bg-[radial-gradient(circle_at_center,rgba(229,38,37,0.3),transparent_60%)]"
      />

      {/* Grid + grain */}
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_20%,transparent_80%)]" />
      <div className="absolute inset-0 noise opacity-[0.06] dark:opacity-[0.08] mix-blend-overlay" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollProgress: thin brand bar at the very top                             */
/* -------------------------------------------------------------------------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand-deep via-brand-dark to-brand"
    />
  );
}

/* -------------------------------------------------------------------------- */
/* NodeNetwork: interactive canvas of connected nodes (the NODOS idea)        */
/* -------------------------------------------------------------------------- */
export function NodeNetwork({ className, density = 0.00009, linkDistance = 150, accent = '229,38,37' }) {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const isDark = theme === 'dark';
    const lineBase = isDark ? '255,255,255' : '40,20,20';
    const mouse = { x: -9999, y: -9999 };
    let nodes = [];
    let raf = 0;
    let running = true;
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(24, Math.min(110, Math.floor(w * h * density)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 1,
        hot: Math.random() < 0.18,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduce) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
          // gentle pull toward cursor
          const dxm = mouse.x - a.x;
          const dym = mouse.y - a.y;
          const dm = Math.hypot(dxm, dym);
          if (dm < 200) {
            a.x += dxm * 0.004;
            a.y += dym * 0.004;
          }
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDistance) {
            const alpha = (1 - d / linkDistance) * (isDark ? 0.22 : 0.16);
            ctx.strokeStyle = a.hot || b.hot ? `rgba(${accent},${alpha * 1.8})` : `rgba(${lineBase},${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const md = Math.hypot(mouse.x - a.x, mouse.y - a.y);
        if (md < 180) {
          ctx.strokeStyle = `rgba(${accent},${(1 - md / 180) * 0.55})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.hot ? a.r + 1 : a.r, 0, Math.PI * 2);
        ctx.fillStyle = a.hot ? `rgba(${accent},0.9)` : `rgba(${lineBase},${isDark ? 0.5 : 0.35})`;
        ctx.fill();
      }
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const io = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      if (visible && !running) {
        running = true;
        raf = requestAnimationFrame(draw);
      } else if (!visible) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });

    resize();
    draw();
    io.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [theme, reduce, density, linkDistance, accent]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
