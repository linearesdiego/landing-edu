import React from 'react';
import { Helmet } from 'react-helmet';
import { CtaPanel } from '@/components/CtaPanel.jsx';
import { AboutHero } from '@/components/nosotros/AboutHero.jsx';
import { TrophyCase } from '@/components/nosotros/TrophyCase.jsx';
import { BusTimeline } from '@/components/nosotros/BusTimeline.jsx';
import { TeamLine } from '@/components/nosotros/TeamLine.jsx';
import { AgileBoard } from '@/components/nosotros/AgileBoard.jsx';

export default function NosotrosPage() {
  return (
    <>
      <Helmet>
        <title>NODOS EdTech - Sobre Nosotros</title>
        <meta name="description" content="Conocé al equipo detrás de la transformación educativa en LATAM." />
      </Helmet>

      <AboutHero />
      <TrophyCase />
      <BusTimeline />
      <TeamLine />
      <AgileBoard />
      <CtaPanel
        title={[{ text: '¿Querés ser parte del' }, { text: 'cambio?', className: 'text-brand-gradient' }]}
        subtitle="Conocé cómo NODOS puede transformar la gestión de tu institución educativa."
        button="Contactar a nuestro equipo"
      />
    </>
  );
}
