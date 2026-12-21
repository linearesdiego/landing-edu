import React from 'react';
import { Quote, TrendingUp } from 'lucide-react';

export function TestimonialCard({ testimonial }) {
  const getText = (field) => typeof field === 'object' ? (field?.es || field?.en || '') : field;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-900 rounded-[2rem] p-6 sm:p-8 border border-zinc-100 dark:border-zinc-800 shadow-sm dark:shadow-black/20 hover:shadow-2xl hover:shadow-[#E52625]/5 dark:hover:shadow-[#E52625]/10 transition-all duration-300 group relative overflow-hidden">
      
      {/* Detalle visual: Borde superior rojo que aparece al hacer hover */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#E52625] to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      {/* Ícono y Cita */}
      <div className="mb-6 sm:mb-8 relative z-10">
        <Quote className="w-10 h-10 sm:w-12 sm:h-12 text-[#E52625]/10 dark:text-[#E52625]/20 absolute -top-2 sm:-top-3 -left-2 transform -scale-x-100" />
        <p className="text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300 relative z-10 font-medium italic transition-colors duration-300">
          "{getText(testimonial.quote)}"
        </p>
      </div>

      {/* Información del Autor */}
      <div className="mt-auto flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-red-50 dark:bg-zinc-800 flex items-center justify-center border border-red-100 dark:border-zinc-700 flex-shrink-0 transition-colors duration-300">
          <span className="text-[#E52625] font-bold text-base sm:text-lg tracking-wider">
            {getText(testimonial.author).split(' ').map(n => n[0]).join('').substring(0, 2)}
          </span>
        </div>
        <div>
          <p className="font-bold text-zinc-900 dark:text-white text-base sm:text-lg leading-tight transition-colors duration-300">{getText(testimonial.author)}</p>
          <p className="text-xs sm:text-sm font-semibold text-[#E52625]">{getText(testimonial.role)}</p>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 transition-colors duration-300">{getText(testimonial.institution)}</p>
        </div>
      </div>

      {/* Métricas de Impacto */}
      {testimonial.metrics && (
        <div className="grid grid-cols-3 gap-1 sm:gap-2 p-3 sm:p-4 bg-zinc-50 dark:bg-zinc-950/50 rounded-2xl border border-zinc-100 dark:border-zinc-800 transition-colors duration-300">
          <div className="text-center">
            <p className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">{testimonial.metrics.timeReduction}</p>
            <p className="text-[9px] sm:text-[10px] text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest mt-1">Tiempo</p>
          </div>
          <div className="text-center border-l border-r border-zinc-200 dark:border-zinc-800">
            <p className="text-lg sm:text-xl font-bold text-[#E52625] flex items-center justify-center gap-1">
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
              {testimonial.metrics.satisfaction}
            </p>
            <p className="text-[9px] sm:text-[10px] text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest mt-1">Aprobación</p>
          </div>
          <div className="text-center">
            <p className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">{testimonial.metrics.efficiency}</p>
            <p className="text-[9px] sm:text-[10px] text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest mt-1">Retención</p>
          </div>
        </div>
      )}
    </div>
  );
}