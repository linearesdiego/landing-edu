import React from 'react';
import { Helmet } from 'react-helmet';
import { Reveal } from '@/components/motion/primitives.jsx';

export default function TermsPage() {
  return (
    <>
      <Helmet>
        <title>Términos de Servicio - NODOS EdTech</title>
        <meta name="description" content="Términos y condiciones de uso de la plataforma NODOS EdTech." />
      </Helmet>
      <div className="px-3 pb-8 pt-32 md:px-6 md:pt-40">
        <Reveal y={50} className="mx-auto max-w-4xl">
          <div className="glass-strong glass-edge rounded-[2rem] p-6 sm:p-10 md:rounded-[2.5rem] md:p-14">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 md:mb-8 text-zinc-900 dark:text-white text-balance">Términos de Servicio</h1>
            <div className="prose dark:prose-invert max-w-none space-y-6 text-sm sm:text-base text-muted-foreground dark:text-zinc-400">
              <p>Última actualización: {new Date().toLocaleDateString()}</p>
              
              <section className="space-y-3 md:space-y-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground dark:text-white text-balance">1. Aceptación de los términos</h2>
                <p>Al acceder y utilizar la plataforma NODOS EdTech, usted acepta estar sujeto a estos Términos de Servicio y a todas las leyes y regulaciones aplicables. Si no está de acuerdo con alguno de estos términos, se le prohíbe utilizar o acceder a este sitio.</p>
              </section>

              <section className="space-y-3 md:space-y-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground dark:text-white text-balance">2. Licencia de uso</h2>
                <p>Se concede permiso para descargar temporalmente una copia de los materiales (información o software) en el sitio web de NODOS EdTech para visualización transitoria personal y no comercial. Esta es la concesión de una licencia, no una transferencia de título.</p>
              </section>

              <section className="space-y-3 md:space-y-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground dark:text-white text-balance">3. Responsabilidades del usuario</h2>
                <p>Como usuario de nuestra plataforma educativa, usted es responsable de mantener la confidencialidad de su cuenta y contraseña, y de restringir el acceso a su computadora o dispositivo móvil.</p>
              </section>

              <section className="space-y-3 md:space-y-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground dark:text-white text-balance">4. Modificaciones</h2>
                <p>NODOS EdTech puede revisar estos términos de servicio para su sitio web en cualquier momento sin previo aviso. Al utilizar este sitio web, usted acepta estar sujeto a la versión actual de estos Términos de Servicio.</p>
              </section>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}