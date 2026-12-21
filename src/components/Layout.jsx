import React, { useEffect, useRef } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Header } from '@/components/Header.jsx';
import { Footer } from '@/components/Footer.jsx';
import { AuroraBackground, ScrollProgress } from '@/components/motion/Background.jsx';
import { EASE_OUT } from '@/components/motion/primitives.jsx';

export default function Layout() {
  const location = useLocation();
  const outlet = useOutlet();
  // La primera carga no hace la transición entre páginas. Va acá y no como
  // initial={false} en AnimatePresence: eso anularía las animaciones de entrada
  // de todo el contenido.
  const firstLoad = useRef(true);
  useEffect(() => {
    firstLoad.current = false;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AuroraBackground />
      <ScrollProgress />
      <Header />
      <AnimatePresence
        mode="wait"
        onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}
      >
        <motion.div
          key={location.pathname}
          initial={firstLoad.current ? false : { opacity: 0, y: 24, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -16, filter: 'blur(12px)' }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="relative"
        >
          <main>{outlet}</main>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
