import React, { Suspense } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Helmet } from 'react-helmet-async';

const Hero = React.lazy(() => import('./components/Hero'));
const About = React.lazy(() => import('./components/About'));
const Projects = React.lazy(() => import('./components/Projects'));
const Technologies = React.lazy(() => import('./components/Technologies'));
const Experience = React.lazy(() => import('./components/Experience'));
const Contact = React.lazy(() => import('./components/Contact'));

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="relative min-h-screen overflow-x-hidden bg-chalk transition-colors duration-300 dark:bg-ink">
    {/* El color de marca vive en la luz, no en el texto. */}
    <div className="pointer-events-none fixed inset-0 z-0">
      <div className="ambient -top-64 left-1/2 h-[640px] w-[1100px] -translate-x-1/2 bg-primary-500/15 dark:bg-primary-500/20" />
      <div className="ambient -bottom-72 -right-40 h-[600px] w-[760px] bg-blue-500/10" />
      <div className="grid-dots" />
    </div>

    <div className="relative z-10">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  </div>
);

const Loading = () => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <span className="font-mono text-[13px] text-graphite/[0.5] dark:text-chalk/[0.5]">Cargando…</span>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <Helmet>
        <title>Emanuel Londoño | Desarrollador Full Stack</title>
        <meta
          name="description"
          content="Portafolio de Emanuel Londoño, Desarrollador Full Stack en TypeScript y .NET 8. SaaS multi-tenant en Nheo, desarrollo con IA en Cyclops SAS y Fitally, producto propio en producción."
        />
        <meta property="og:title" content="Emanuel Londoño | Desarrollador Full Stack" />
        <meta
          property="og:description"
          content="Desarrollador Full Stack en TypeScript y .NET 8. Backends con arquitecturas limpias, calidad asegurada con pruebas automatizadas y un producto propio en producción."
        />
        <meta property="og:image" content="/images/og-image.webp" />
      </Helmet>
      <Layout>
        <Suspense fallback={<Loading />}>
          <Hero />
          <Experience />
          <Projects />
          <Technologies />
          <About />
          <Contact />
        </Suspense>
      </Layout>
    </ThemeProvider>
  );
}

export default App;
