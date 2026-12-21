import React from 'react';
import { Card, CardHeader, CardContent } from './Card.jsx';
import { MapPin, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

export function CaseStudyCard({ caseStudy }) {
  const { language, t } = useLanguage();

  return (
    <Card className="flex flex-col h-full overflow-hidden dark:bg-zinc-900 dark:border-zinc-800 dark:shadow-black/20 transition-colors duration-300">
      <div className="aspect-video w-full overflow-hidden">
        <img
          src={caseStudy.image}
          alt={caseStudy.institution[language]}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4 mb-3">
          <div>
            <h3 className="text-lg md:text-xl font-semibold text-foreground dark:text-white mb-1 transition-colors duration-300">
              {caseStudy.institution[language]}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground dark:text-zinc-400 transition-colors duration-300">{caseStudy.type[language]}</p>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground dark:text-zinc-400 shrink-0 transition-colors duration-300">
            <MapPin className="w-3 h-3" />
            <span>{caseStudy.location[language]}</span>
          </div>
        </div>
        <div className="bg-primary/5 dark:bg-primary/10 border-l-4 border-primary p-3 sm:p-4 rounded-r-lg transition-colors duration-300">
          <div className="flex items-start gap-2">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-primary shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm font-medium text-foreground dark:text-zinc-200 transition-colors duration-300">
              {caseStudy.impactQuote[language]}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4 sm:p-6 pt-0 sm:pt-0">
        <p className="text-sm sm:text-base leading-relaxed text-muted-foreground dark:text-zinc-400 mb-6 transition-colors duration-300">
          {caseStudy.description[language]}
        </p>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="bg-muted/50 dark:bg-zinc-800/50 rounded-lg p-2 sm:p-3 transition-colors duration-300">
            <p className="text-xl sm:text-2xl font-bold text-primary">{caseStudy.metrics.adminReduction}</p>
            <p className="text-[10px] sm:text-xs text-muted-foreground dark:text-zinc-400 mt-1 transition-colors duration-300">
              {t.community.metricsLabels.adminReduction}
            </p>
          </div>
          <div className="bg-muted/50 dark:bg-zinc-800/50 rounded-lg p-2 sm:p-3 transition-colors duration-300">
            <p className="text-xl sm:text-2xl font-bold text-secondary">{caseStudy.metrics.parentSatisfaction}</p>
            <p className="text-[10px] sm:text-xs text-muted-foreground dark:text-zinc-400 mt-1 transition-colors duration-300">
              {t.community.metricsLabels.parentSatisfaction}
            </p>
          </div>
          <div className="bg-muted/50 dark:bg-zinc-800/50 rounded-lg p-2 sm:p-3 transition-colors duration-300">
            <p className="text-xl sm:text-2xl font-bold text-primary">{caseStudy.metrics.hoursSaved}</p>
            <p className="text-[10px] sm:text-xs text-muted-foreground dark:text-zinc-400 mt-1 transition-colors duration-300">
              {t.community.metricsLabels.hoursSaved}
            </p>
          </div>
          <div className="bg-muted/50 dark:bg-zinc-800/50 rounded-lg p-2 sm:p-3 transition-colors duration-300">
            <p className="text-xl sm:text-2xl font-bold text-secondary">{caseStudy.metrics.teacherAdoption}</p>
            <p className="text-[10px] sm:text-xs text-muted-foreground dark:text-zinc-400 mt-1 transition-colors duration-300">
              {t.community.metricsLabels.teacherAdoption}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}