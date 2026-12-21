import React from 'react';
import { Card, CardHeader, CardContent } from './Card.jsx';
import { Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

export function ModuleCard({ module }) {
  const { language } = useLanguage();

  return (
    <Card className="flex flex-col h-full dark:bg-zinc-900 dark:border-zinc-800 dark:shadow-black/20 transition-colors duration-300 group">
      <div className="aspect-[21/9] w-full overflow-hidden">
        <img
          src={module.image}
          alt={module.title[language]}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <CardHeader className="p-3 sm:p-4 pb-1 sm:pb-2">
        <h3 className="text-base md:text-lg font-bold leading-snug text-balance dark:text-white transition-colors duration-300">
          {module.title[language]}
        </h3>
      </CardHeader>
      <CardContent className="flex-1 p-3 sm:p-4 pt-0 sm:pt-0 flex flex-col">
        <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground dark:text-zinc-400 mb-4 flex-grow transition-colors duration-300">
          {module.description[language]}
        </p>
        <div className="space-y-2 mt-auto">
          <h4 className="font-bold text-[10px] sm:text-xs uppercase tracking-wider text-primary">
            {language === 'es' ? 'Beneficios' : 'Benefits'}
          </h4>
          <ul className="space-y-1.5">
            {module.benefits[language].slice(0, 2).map((benefit, index) => (
              <li key={index} className="flex items-start gap-1.5">
                <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-secondary shrink-0 mt-0.5" />
                <span className="text-[10px] sm:text-xs text-foreground/90 dark:text-zinc-300 leading-tight">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}