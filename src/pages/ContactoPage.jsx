import React, { useCallback, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Hallway } from '@/components/contacto/Hallway.jsx';
import { MessageBook } from '@/components/contacto/MessageBook.jsx';
import { useToast } from '@/hooks/use-toast';

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function ContactoPage() {
  const location = useLocation();
  const [params] = useSearchParams();
  const { toast } = useToast();
  const [segment, setSegment] = useState(params.get('tipo') === 'gobierno' ? 'b2g' : 'b2b');

  useEffect(() => {
    if (params.get('tipo') === 'gobierno') setSegment('b2g');
  }, [params]);

  // Deep links: /contacto#agendar and /contacto#mensaje
  useEffect(() => {
    const id = location.hash.replace('#', '');
    if (!id) return;
    const t = setTimeout(() => scrollToId(id), 350);
    return () => clearTimeout(t);
  }, [location.hash, location.key]);

  const onBooked = useCallback(() => {
    toast({ title: '¡Demo agendada!', description: 'Te enviamos la confirmación con el link de Google Meet a tu email.' });
  }, [toast]);

  const goGov = () => {
    setSegment('b2g');
    scrollToId('mensaje');
  };

  return (
    <>
      <Helmet>
        <title>NODOS EdTech - Agendá una demo</title>
        <meta name="description" content="Agendá una demo de 30 minutos de NODOS por Google Meet, sin costo y sin compromiso. O escribinos y te contactamos." />
      </Helmet>

      <Hallway onBooked={onBooked} onMinistry={goGov} />
      <MessageBook segment={segment} onAgenda={() => scrollToId('agendar')} />
    </>
  );
}
