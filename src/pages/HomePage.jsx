import React from 'react';
import { Helmet } from 'react-helmet';
import { Hero } from '@/components/home/Hero.jsx';
import { ProblemSection } from '@/components/home/ProblemSection.jsx';
import { SolutionSection } from '@/components/home/SolutionSection.jsx';
import { CommunitySection } from '@/components/home/CommunitySection.jsx';
import { RecognitionSection } from '@/components/home/RecognitionSection.jsx';
import { CtaPanel } from '@/components/CtaPanel.jsx';

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>NODOS EdTech - Educación conectada de calidad</title>
        <meta name="description" content="Transformamos la gestión educativa con tecnología innovadora." />
      </Helmet>

      <Hero />
      <ProblemSection />
      <SolutionSection />
      <CommunitySection />
      <RecognitionSection />
      <CtaPanel
        title={[{ text: '¿Listo para transformar tu' }, { text: 'institución?', className: 'text-brand-gradient' }]}
        subtitle="Unite a las más de 1.200 instituciones que ya simplificaron su día a día con NODOS."
        button="Hablar con un asesor hoy"
        to="/contacto#agendar"
      />
    </>
  );
}
