import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Header } from '@/components/Header.jsx';
import { Footer } from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Users, BookOpen, Calendar, Headphones as HeadphonesIcon, Video, FileText, Award, ArrowRight, Mail } from 'lucide-react';

export default function ComunidadPage() {
  return (
    <>
      <Helmet>
        <title>Comunidad NODOS - Conectando Educadores</title>
        <meta name="description" content="Únete a la comunidad NODOS. Accede a recursos exclusivos, eventos y conecta con otros educadores." />
      </Helmet>
      <div className="min-h-screen bg-background transition-colors duration-300">
        <Header />

        {/* HERO SECTION */}
        <section className="relative pt-24 pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-zinc-50 dark:bg-zinc-900 transition-colors duration-300">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] dark:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] z-0" />
          <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
            <Badge className="mb-4 md:mb-6 bg-primary/10 text-primary hover:bg-primary/20 border-none px-3 py-1 md:px-4 md:py-1.5 text-xs md:text-sm">
              Red de Innovación Educativa
            </Badge>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground dark:text-white mb-4 md:mb-6 text-balance">
              Únete a la comunidad <span className="text-primary">NODOS</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground dark:text-zinc-400 mb-8 md:mb-10 leading-relaxed text-balance">
              Un espacio diseñado para directivos, docentes y administradores que buscan transformar la educación a través de la tecnología y la colaboración.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4 px-4 sm:px-0">
              <Button size="lg" className="w-full sm:w-auto rounded-full px-6 py-6 md:px-8 md:py-6 text-base md:text-lg bg-primary hover:bg-primary/90 text-white shadow-lg hover:-translate-y-1 transition-all">
                Unirme gratis
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-6 py-6 md:px-8 md:py-6 text-base md:text-lg border-border dark:border-zinc-700 hover:bg-muted dark:hover:bg-zinc-800 transition-all">
                Explorar recursos
              </Button>
            </div>
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section className="py-16 md:py-24 bg-background transition-colors duration-300">
          <div className="container-custom">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground dark:text-white mb-3 md:mb-4 text-balance">¿Por qué ser parte?</h2>
              <p className="text-base md:text-lg text-muted-foreground dark:text-zinc-400 max-w-2xl mx-auto text-balance">
                Nuestra comunidad te brinda las herramientas y conexiones necesarias para llevar tu institución al siguiente nivel.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
              <Card className="bg-card dark:bg-zinc-900 border-border dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <CardHeader className="p-5 md:p-6 pb-2 md:pb-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                    <Users className="w-6 h-6 md:w-7 md:h-7 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-lg md:text-xl dark:text-white">Networking con educadores</CardTitle>
                </CardHeader>
                <CardContent className="p-5 md:p-6 pt-0 md:pt-0">
                  <p className="text-sm md:text-base text-muted-foreground dark:text-zinc-400">
                    Conecta con líderes educativos de toda la región. Comparte experiencias, resuelve dudas y crea alianzas estratégicas con instituciones afines.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card dark:bg-zinc-900 border-border dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <CardHeader className="p-5 md:p-6 pb-2 md:pb-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                    <BookOpen className="w-6 h-6 md:w-7 md:h-7 text-orange-600 dark:text-orange-400" />
                  </div>
                  <CardTitle className="text-lg md:text-xl dark:text-white">Acceso a recursos exclusivos</CardTitle>
                </CardHeader>
                <CardContent className="p-5 md:p-6 pt-0 md:pt-0">
                  <p className="text-sm md:text-base text-muted-foreground dark:text-zinc-400">
                    Biblioteca premium con plantillas, guías de implementación, casos de estudio y material didáctico listo para usar en tu colegio.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card dark:bg-zinc-900 border-border dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <CardHeader className="p-5 md:p-6 pb-2 md:pb-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                    <Calendar className="w-6 h-6 md:w-7 md:h-7 text-green-600 dark:text-green-400" />
                  </div>
                  <CardTitle className="text-lg md:text-xl dark:text-white">Eventos mensuales</CardTitle>
                </CardHeader>
                <CardContent className="p-5 md:p-6 pt-0 md:pt-0">
                  <p className="text-sm md:text-base text-muted-foreground dark:text-zinc-400">
                    Participa en webinars, talleres prácticos y mesas redondas con expertos en tecnología educativa y gestión escolar.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card dark:bg-zinc-900 border-border dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <CardHeader className="p-5 md:p-6 pb-2 md:pb-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                    <HeadphonesIcon className="w-6 h-6 md:w-7 md:h-7 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle className="text-lg md:text-xl dark:text-white">Soporte prioritario</CardTitle>
                </CardHeader>
                <CardContent className="p-5 md:p-6 pt-0 md:pt-0">
                  <p className="text-sm md:text-base text-muted-foreground dark:text-zinc-400">
                    Canal directo con nuestro equipo de éxito del cliente y acceso anticipado a nuevas funcionalidades de la plataforma NODOS.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* EVENTS SECTION */}
        <section className="py-16 md:py-24 bg-zinc-50 dark:bg-zinc-900/50 border-y border-border dark:border-zinc-800 transition-colors duration-300">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-12 gap-4 md:gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground dark:text-white mb-2 md:mb-4">Próximos Eventos</h2>
                <p className="text-sm md:text-base text-muted-foreground dark:text-zinc-400 max-w-xl">
                  Agéndate para nuestras próximas sesiones en vivo y capacitaciones.
                </p>
              </div>
              <Button variant="outline" className="rounded-full w-full md:w-auto">Ver calendario completo</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {[
                { title: "Webinar: IA en el Aula", date: "15 de Abril, 2026", type: "Online", tag: "Tecnología" },
                { title: "Taller: Gestión de Morosidad", date: "22 de Abril, 2026", type: "Online", tag: "Administración" },
                { title: "Cumbre NODOS 2026", date: "10 de Mayo, 2026", type: "Presencial / Híbrido", tag: "Conferencia" }
              ].map((event, i) => (
                <div key={i} className="bg-white dark:bg-zinc-950 p-5 md:p-6 rounded-2xl border border-border dark:border-zinc-800 hover:border-primary/50 transition-colors group">
                  <Badge variant="secondary" className="mb-3 md:mb-4 text-xs md:text-sm">{event.tag}</Badge>
                  <h3 className="text-lg md:text-xl font-bold text-foreground dark:text-white mb-2 group-hover:text-primary transition-colors">{event.title}</h3>
                  <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground dark:text-zinc-400 mb-4 md:mb-6">
                    <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                    <span>{event.date}</span>
                    <span className="mx-1 md:mx-2">•</span>
                    <span>{event.type}</span>
                  </div>
                  <Button variant="ghost" className="w-full justify-between group-hover:bg-primary/5 text-sm md:text-base">
                    Inscribirse <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RESOURCES SECTION */}
        <section className="py-16 md:py-24 bg-background transition-colors duration-300">
          <div className="container-custom">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground dark:text-white mb-3 md:mb-4">Centro de Recursos</h2>
              <p className="text-sm md:text-base text-muted-foreground dark:text-zinc-400 max-w-2xl mx-auto text-balance">
                Material curado por expertos para facilitar la adopción tecnológica en tu institución.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <div className="flex flex-col items-center text-center p-5 md:p-6 rounded-2xl hover:bg-muted dark:hover:bg-zinc-900 transition-colors cursor-pointer">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3 md:mb-4 text-primary">
                  <FileText className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-foreground dark:text-white mb-1 md:mb-2">Documentación</h3>
                <p className="text-xs md:text-sm text-muted-foreground dark:text-zinc-400">Manuales técnicos y guías paso a paso.</p>
              </div>
              <div className="flex flex-col items-center text-center p-5 md:p-6 rounded-2xl hover:bg-muted dark:hover:bg-zinc-900 transition-colors cursor-pointer">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3 md:mb-4 text-primary">
                  <BookOpen className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-foreground dark:text-white mb-1 md:mb-2">Mejores Prácticas</h3>
                <p className="text-xs md:text-sm text-muted-foreground dark:text-zinc-400">Estrategias probadas por colegios líderes.</p>
              </div>
              <div className="flex flex-col items-center text-center p-5 md:p-6 rounded-2xl hover:bg-muted dark:hover:bg-zinc-900 transition-colors cursor-pointer">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3 md:mb-4 text-primary">
                  <Award className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-foreground dark:text-white mb-1 md:mb-2">Casos de Éxito</h3>
                <p className="text-xs md:text-sm text-muted-foreground dark:text-zinc-400">Historias reales de transformación.</p>
              </div>
              <div className="flex flex-col items-center text-center p-5 md:p-6 rounded-2xl hover:bg-muted dark:hover:bg-zinc-900 transition-colors cursor-pointer">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3 md:mb-4 text-primary">
                  <Video className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-foreground dark:text-white mb-1 md:mb-2">Tutoriales</h3>
                <p className="text-xs md:text-sm text-muted-foreground dark:text-zinc-400">Videos cortos para dominar la plataforma.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-16 md:py-24 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
          <div className="container-custom relative z-10">
            <div className="max-w-3xl mx-auto text-center text-white">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-balance">Sé parte del futuro de la educación</h2>
              <p className="text-base md:text-xl text-white/80 mb-8 md:mb-10 text-balance">
                Suscríbete a nuestro boletín para recibir invitaciones a eventos, recursos gratuitos y novedades de la plataforma.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto px-4 sm:px-0" onSubmit={(e) => e.preventDefault()}>
                <div className="relative flex-grow">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-400 w-4 h-4 md:w-5 md:h-5" />
                  <Input 
                    type="email" 
                    placeholder="Tu correo electrónico" 
                    className="w-full pl-10 md:pl-12 py-5 md:py-6 text-sm md:text-base rounded-full bg-white text-zinc-900 border-none focus-visible:ring-2 focus-visible:ring-white/50"
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="rounded-full py-5 md:py-6 px-6 md:px-8 text-sm md:text-base bg-zinc-900 hover:bg-zinc-800 text-white whitespace-nowrap">
                  Unirme Ahora
                </Button>
              </form>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}