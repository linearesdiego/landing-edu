import React, { useEffect, useRef, useState } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, ExternalLink } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext.jsx';

export const CAL_LINK = 'juancruzgonzalezsevilla/demo-nodos-edtech';
export const CAL_URL = `https://cal.com/${CAL_LINK}`;
const NAMESPACE = 'demo-nodos';

const brandVars = {
  light: { 'cal-brand': '#E52625' },
  dark: { 'cal-brand': '#E52625' },
};

function Skeleton() {
  return (
    <div className="absolute inset-0 grid grid-cols-1 gap-6 p-6 md:grid-cols-[1fr_1.4fr] md:p-8">
      <div className="hidden space-y-4 md:block">
        <div className="h-10 w-10 animate-pulse rounded-full bg-black/5 dark:bg-white/10" />
        <div className="h-4 w-32 animate-pulse rounded bg-black/5 dark:bg-white/10" />
        <div className="h-7 w-56 animate-pulse rounded bg-black/5 dark:bg-white/10" />
        <div className="space-y-2 pt-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-3 animate-pulse rounded bg-black/5 dark:bg-white/10" style={{ width: `${90 - i * 12}%` }} />
          ))}
        </div>
      </div>
      <div>
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
          <CalendarDays className="h-4 w-4 animate-pulse text-brand" /> Cargando disponibilidad…
        </div>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }).map((_, i) => (
            <div key={i} className="aspect-square animate-pulse rounded-lg bg-black/5 dark:bg-white/10" style={{ animationDelay: `${(i % 7) * 60}ms` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function BookingEmbed({ onBooked }) {
  const { theme } = useTheme();
  const [ready, setReady] = useState(false);
  const containerRef = useRef(null);

  // Brand colour + layout, and keep the embed in sync with the site theme
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const cal = await getCalApi({ namespace: NAMESPACE });
      if (cancelled) return;
      cal('ui', {
        theme,
        cssVarsPerTheme: brandVars,
        hideEventTypeDetails: true,
        layout: 'month_view',
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [theme]);

  // Events: hide the skeleton when ready, notify on booking
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const cal = await getCalApi({ namespace: NAMESPACE });
      if (cancelled) return;
      cal('on', { action: 'linkReady', callback: () => setReady(true) });
      cal('on', { action: 'bookingSuccessful', callback: () => onBooked?.() });
    })();
    // Cal reveals its iframe (visibility: visible) once the booker is rendered:
    // watch for that, since 'linkReady' is not always emitted.
    const poll = setInterval(() => {
      const iframe = containerRef.current?.querySelector('iframe');
      if (iframe && getComputedStyle(iframe).visibility === 'visible') {
        setReady(true);
        clearInterval(poll);
      }
    }, 250);
    // Fallback: never leave the skeleton up forever
    const t = setTimeout(() => setReady(true), 10000);
    return () => {
      cancelled = true;
      clearInterval(poll);
      clearTimeout(t);
    };
  }, [onBooked]);

  return (
    <div className="relative">
      <div ref={containerRef} className="relative min-h-[640px] md:min-h-[600px]">
        <AnimatePresence>
          {!ready && (
            <motion.div key="skeleton" exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0 z-10">
              <Skeleton />
            </motion.div>
          )}
        </AnimatePresence>
        <motion.div animate={{ opacity: ready ? 1 : 0 }} transition={{ duration: 0.5 }}>
          <Cal
            namespace={NAMESPACE}
            calLink={CAL_LINK}
            style={{ width: '100%', height: '100%', overflow: 'auto' }}
            config={{ layout: 'month_view', theme }}
          />
        </motion.div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/5 px-5 py-3 text-sm text-zinc-600 dark:border-white/10 dark:text-zinc-300">
        <span>Reserva segura con Cal.com · Google Meet</span>
        <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
          Abrir en otra pestaña <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
