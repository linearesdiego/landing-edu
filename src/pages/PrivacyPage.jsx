import React from 'react';
import { Helmet } from 'react-helmet';
import { Reveal } from '@/components/motion/primitives.jsx';

export default function PrivacyPage() {
  return (
    <>
      <Helmet>
        <title>Política de Privacidad - NODOS EdTech</title>
        <meta name="description" content="Política de privacidad y manejo de datos de NODOS EdTech." />
      </Helmet>
      <div className="px-3 pb-8 pt-32 md:px-6 md:pt-40">
        <Reveal y={50} className="mx-auto max-w-4xl">
          <div className="glass-strong glass-edge rounded-[2rem] p-6 sm:p-10 md:rounded-[2.5rem] md:p-14">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 md:mb-8 text-zinc-900 dark:text-white text-balance">Política de Privacidad</h1>
            <div className="prose dark:prose-invert max-w-none space-y-6 text-sm sm:text-base text-muted-foreground dark:text-zinc-400">
              <p>Última actualización: {new Date().toLocaleDateString()}</p>
              
              <section className="space-y-3 md:space-y-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground dark:text-white text-balance">1. Información que recopilamos</h2>
                <p>En NODOS EdTech, recopilamos información para proporcionar mejores servicios a todos nuestros usuarios. Esto incluye información básica como su nombre y dirección de correo electrónico, así como datos más complejos relacionados con el uso de nuestra plataforma educativa.</p>
              </section>

              <section className="space-y-3 md:space-y-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground dark:text-white text-balance">2. Uso de la información</h2>
                <p>Utilizamos la información que recopilamos para proporcionar, mantener, proteger y mejorar nuestros servicios, así como para desarrollar nuevos servicios y proteger a NODOS y a nuestros usuarios.</p>
              </section>

              <section className="space-y-3 md:space-y-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground dark:text-white text-balance">3. Compartir información</h2>
                <p>No compartimos información personal con empresas, organizaciones ni particulares que no formen parte de NODOS, a menos que se dé alguna de las siguientes circunstancias: con su consentimiento, para el procesamiento externo, o por motivos legales.</p>
              </section>

              <section className="space-y-3 md:space-y-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground dark:text-white text-balance">4. Seguridad de los datos</h2>
                <p>Nos esforzamos por proteger a NODOS y a nuestros usuarios frente a cualquier modificación, divulgación o destrucción no autorizada de los datos que conservamos o frente al acceso no autorizado a los mismos.</p>
              </section>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}