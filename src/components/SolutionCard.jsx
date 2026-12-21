import React from 'react';
import { Card, CardHeader, CardContent } from './Card.jsx';
import { BookOpen, MessageSquare, Zap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

export function SolutionCard({ solution }) {
  const { language } = useLanguage();

  const renderIcon = () => {
    switch (solution.icon) {
      case 'GraduationCap':
        return <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />;
      case 'MessageSquare':
        return <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />;
      case 'Zap':
        return <Zap className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />;
      default:
        return null;
    }
  };

  return (
    <Card className="flex flex-col h-full dark:bg-zinc-900 dark:border-zinc-800 dark:shadow-black/20 transition-colors duration-300">
      <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-4">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-4 transition-colors duration-300">
          {renderIcon()}
        </div>
        <h3 className="text-lg md:text-xl font-semibold leading-snug text-balance dark:text-white transition-colors duration-300">{solution.title[language]}</h3>
      </CardHeader>
      <CardContent className="flex-1 p-4 sm:p-6 pt-0 sm:pt-0">
        <p className="text-sm sm:text-base leading-relaxed text-muted-foreground dark:text-zinc-400 transition-colors duration-300">
          {solution.description[language]}
        </p>
      </CardContent>
    </Card>
  );
}