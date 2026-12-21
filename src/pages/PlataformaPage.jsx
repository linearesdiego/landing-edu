import React from 'react';
import { Helmet } from 'react-helmet';
import { CtaPanel } from '@/components/CtaPanel.jsx';
import { SchoolHero } from '@/components/plataforma/SchoolHero.jsx';
import { HubSection } from '@/components/plataforma/HubSection.jsx';
import { RolesSection } from '@/components/plataforma/RolesSection.jsx';
import { ReportCard } from '@/components/plataforma/ReportCard.jsx';
import { Supplies } from '@/components/plataforma/Supplies.jsx';
import { GovChart } from '@/components/plataforma/GovChart.jsx';
import { Hopscotch } from '@/components/plataforma/Hopscotch.jsx';

export default function PlataformaPage() {
  return (
    <>
      <Helmet>
        <title>Plataforma NODOS - Ecosistema Educativo Integral</title>
        <meta name="description" content="Toda tu institución en una sola plataforma: gestión académica, comunicación con familias, administración y datos para decidir. Para escuelas y ministerios de educación." />
      </Helmet>

      <SchoolHero />
      <HubSection />
      <RolesSection />
      <ReportCard />
      <Supplies />
      <GovChart />
      <Hopscotch />
      <CtaPanel
        title={[{ text: 'Mirá NODOS funcionando en' }, { text: 'tu institución.', className: 'text-brand-gradient' }]}
        subtitle="Agendá una demo de 30 minutos, sin costo y sin compromiso, y descubrí cómo NODOS simplifica tu día a día."
        button="Agendar Demo"
        to="/contacto#agendar"
        secondary={{ label: 'Soy un Ministerio', to: '/contacto?tipo=gobierno#mensaje', className: '!text-gov' }}
      />
    </>
  );
}
