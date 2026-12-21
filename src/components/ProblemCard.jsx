import React from 'react';
import { Card, CardHeader, CardContent } from './Card.jsx';
import { AlertCircle } from 'lucide-react';

export function ProblemCard({ title, description }) {
  return (
    <Card className="flex flex-col h-full dark:bg-zinc-900 dark:border-zinc-800 dark:shadow-black/20 transition-colors duration-300">
      <CardHeader className="p-4 sm:p-6 pb-2 sm:pb-4">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-destructive/10 dark:bg-destructive/20 flex items-center justify-center mb-4 transition-colors duration-300">
          <AlertCircle className="w-6 h-6 sm:w-7 sm:h-7 text-destructive" />
        </div>
        <h3 className="text-lg md:text-xl font-semibold leading-snug text-balance dark:text-white transition-colors duration-300">{title}</h3>
      </CardHeader>
      <CardContent className="flex-1 p-4 sm:p-6 pt-0 sm:pt-0">
        <p className="text-sm sm:text-base leading-relaxed text-muted-foreground dark:text-zinc-400 transition-colors duration-300">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}