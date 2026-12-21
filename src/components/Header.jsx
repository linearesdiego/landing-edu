import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, Moon, Sun, X, ArrowRight } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext.jsx';
import { cn } from '@/lib/utils';
import { EASE_OUT } from '@/components/motion/primitives.jsx';

const APP_URL = 'https://appweb.e-nodos.com.ar/';

const LOGO = 'https://horizons-cdn.hostinger.com/ebbd5de2-ce81-46f3-946e-0b86c4fb947d/242c0ab5ae58fae0822b3c26d6d2c71d.png';

const navLinks = [
  { path: '/', label: 'Inicio' },
  { path: '/plataforma', label: 'Plataforma' },
  { path: '/nosotros', label: 'Nosotros' },
  { path: '/contacto', label: 'Contacto' },
];

function ThemeToggle({ className }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
      className={cn(
        'relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full text-zinc-600 dark:text-zinc-300 transition-colors hover:bg-black/5 dark:hover:bg-white/10 hover:text-brand dark:hover:text-brand',
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
        >
          {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function Header() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [pastHero, setPastHero] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setPastHero(y > window.innerHeight * 0.75);
    setHidden(y > 320 && y > prev && !isOpen);
  });

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const isActive = (path) => location.pathname === path;
  // En la home el header flota sobre el video: ahí usa su versión oscura
  const overVideo = location.pathname === '/' && !pastHero;

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
        className={cn('fixed inset-x-0 top-3 md:top-4 z-50 px-3 md:px-8', overVideo && 'dark')}
      >
        <div
          className={cn(
            'mx-auto rounded-full glass-edge transition-[max-width,background,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
            scrolled ? 'glass-strong max-w-5xl' : 'glass max-w-7xl',
          )}
        >
          <div className="relative flex h-14 md:h-16 items-center justify-between px-3 md:px-5">
            {/* Mobile: menu */}
            <div className="flex flex-1 justify-start lg:hidden">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Abrir menú"
                className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-700 dark:text-zinc-200 hover:bg-black/5 dark:hover:bg-white/10"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>

            {/* Desktop: nav */}
            <nav className="hidden flex-1 items-center lg:flex" onMouseLeave={() => setHovered(null)}>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onMouseEnter={() => setHovered(link.path)}
                  className={cn(
                    'relative px-4 py-2 text-sm font-semibold transition-colors duration-200',
                    isActive(link.path) ? 'text-brand dark:text-[#ff6b68]' : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white',
                  )}
                >
                  {hovered === link.path && (
                    <motion.span
                      layoutId="nav-hover"
                      className="absolute inset-0 rounded-full bg-black/5 dark:bg-white/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {isActive(link.path) && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_12px_2px_rgba(229,38,37,0.7)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              ))}
            </nav>

            {/* Logo */}
            <div className="absolute left-1/2 -translate-x-1/2">
              <Link to="/" className="block transition-transform duration-300 hover:scale-105" aria-label="NODOS — Inicio">
                <img
                  src={LOGO}
                  alt="NODOS"
                  className={cn(
                    'object-contain transition-all duration-500 dark:brightness-0 dark:invert',
                    scrolled ? 'w-[100px] md:w-[108px]' : 'w-[108px] md:w-[120px]',
                  )}
                />
              </Link>
            </div>

            {/* Mobile: theme */}
            <div className="flex flex-1 justify-end lg:hidden">
              <ThemeToggle />
            </div>

            {/* Desktop: actions */}
            <div className="hidden flex-1 items-center justify-end gap-2 lg:flex">
              <a
                href={APP_URL}
                className="rounded-full px-4 py-2 text-sm font-semibold text-zinc-700 dark:text-zinc-200 transition-colors hover:text-brand"
              >
                Ingresar
              </a>
              <Link
                to="/contacto"
                className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-br from-brand via-brand to-brand-dark px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_24px_-6px_rgba(229,38,37,0.7)] transition-shadow hover:shadow-[0_8px_30px_-4px_rgba(229,38,37,0.9)]"
              >
                <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-sweep" />
                <span className="relative">Hablar con Ventas</span>
                <ArrowRight className="relative h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <span className="mx-1 h-6 w-px bg-black/10 dark:bg-white/10" />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[70] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 bg-white/40 dark:bg-black/50 backdrop-blur-2xl" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ y: -30, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="glass-strong glass-edge relative m-3 rounded-[2rem] p-6"
            >
              <div className="mb-8 flex items-center justify-between">
                <img src={LOGO} alt="NODOS" className="w-[104px] object-contain dark:brightness-0 dark:invert" />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Cerrar menú"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-black/5 dark:bg-white/10 text-zinc-700 dark:text-zinc-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: EASE_OUT }}
                  >
                    <Link
                      to={link.path}
                      className={cn(
                        'flex items-center justify-between rounded-2xl px-4 py-4 text-2xl font-bold tracking-tight transition-colors',
                        isActive(link.path) ? 'bg-brand/10 text-brand' : 'text-zinc-800 dark:text-zinc-100 hover:bg-black/5 dark:hover:bg-white/5',
                      )}
                    >
                      {link.label}
                      <ArrowRight className="h-5 w-5 opacity-40" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="mt-8 grid gap-3 border-t border-black/5 dark:border-white/10 pt-6"
              >
                <a href={APP_URL} className="glass flex h-12 items-center justify-center rounded-full font-semibold text-zinc-800 dark:text-zinc-100">
                  Ingresar
                </a>
                <Link
                  to="/contacto"
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-br from-brand via-brand to-brand-dark font-semibold text-white shadow-[0_8px_30px_-6px_rgba(229,38,37,0.7)]"
                >
                  Hablar con Ventas <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
