import { motion, useReducedMotion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ChevronDown, Code2, Github, MapPin, Mail } from 'lucide-react';

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  // Resorte por defecto del sistema: damping 1.0, response 0.4 (sin rebote).
  const rise = (delay: number) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { type: 'spring' as const, bounce: 0, duration: 0.7, delay },
  });

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-5 py-28 text-center sm:px-8">
        {/* Disponibilidad */}
        <motion.div
          {...rise(0)}
          className="control mb-8 inline-flex items-center gap-2.5 rounded-full py-1.5 pl-3 pr-4 text-[13.5px] font-medium tracking-caption text-graphite/[0.78] dark:text-chalk/[0.78]"
        >
          <span className="relative flex h-[7px] w-[7px]">
            {!reduceMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#30d158] opacity-75" />
            )}
            <span className="relative inline-flex h-[7px] w-[7px] rounded-full bg-[#30d158] shadow-[0_0_0_4px_rgba(48,209,88,0.16)]" />
          </span>
          <span>
            Full Stack en <strong className="font-semibold text-graphite dark:text-chalk">Nheo</strong> y{' '}
            <strong className="font-semibold text-graphite dark:text-chalk">Cyclops SAS</strong>
          </span>
        </motion.div>

        {/* Nombre: sin degradados sobre texto. */}
        <motion.h1
          {...rise(0.06)}
          className="mb-5 text-[clamp(3.25rem,11vw,6.75rem)] font-semibold leading-[0.94] tracking-display text-graphite dark:text-chalk"
        >
          Emanuel
          <br />
          Londoño
        </motion.h1>

        <motion.div
          {...rise(0.12)}
          className="mb-6 flex items-center justify-center gap-2.5 text-[clamp(1.125rem,3vw,1.625rem)] font-normal tracking-snug text-graphite/[0.66] dark:text-chalk/[0.66]"
        >
          <TypeAnimation
            sequence={[
              'Desarrollador Full Stack',
              2000,
              'TypeScript y .NET 8',
              2000,
              'Arquitecturas escalables',
              2000,
              'QA y Testing',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
          <span className="block h-[1.1em] w-[2px] rounded-sm bg-primary-700 dark:bg-primary-500" />
        </motion.div>

        <motion.p
          {...rise(0.18)}
          className="mx-auto mb-10 max-w-[660px] text-[17px] leading-[1.62] tracking-body text-pretty text-graphite/[0.64] dark:text-chalk/[0.56]"
        >
          Trabajo en dos entornos de producto: SaaS multi-tenant para call centers en Nheo y
          desarrollo con IA en consultoría tecnológica en Cyclops SAS. Construyo backends robustos
          con arquitecturas limpias, aseguro la calidad con pruebas automatizadas y revisión de
          código, y mantengo un producto propio en producción con pagos reales.
        </motion.p>

        {/* Una sola acción principal; el resto en material ligero. */}
        <motion.div {...rise(0.24)} className="mb-11 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => scrollToSection('proyectos')}
            className="pressable focus-ring inline-flex h-[52px] items-center gap-2.5 rounded-full bg-primary-700 px-6 text-[16px] font-semibold tracking-snug text-white shadow-[0_10px_32px_rgba(126,34,206,0.34)] dark:bg-primary-500 dark:shadow-[0_10px_32px_rgba(168,85,247,0.34)]"
          >
            <Code2 className="h-[18px] w-[18px]" />
            <span>Ver proyectos</span>
          </button>

          <button
            onClick={() => scrollToSection('contacto')}
            className="control pressable focus-ring inline-flex h-[52px] items-center gap-2.5 rounded-full px-6 text-[16px] font-medium tracking-snug text-graphite dark:text-chalk"
          >
            <Mail className="h-[18px] w-[18px]" />
            <span>Contáctame</span>
          </button>

          <a
            href="https://github.com/Emanuel0428"
            target="_blank"
            rel="noopener noreferrer"
            className="control pressable focus-ring inline-flex h-[52px] items-center gap-2.5 rounded-full px-6 text-[16px] font-medium tracking-snug text-graphite dark:text-chalk"
          >
            <Github className="h-[18px] w-[18px]" />
            <span>GitHub</span>
          </a>
        </motion.div>

        <motion.div
          {...rise(0.3)}
          className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-[14px] font-medium text-graphite/[0.52] dark:text-chalk/[0.52]"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            Medellín, Colombia
          </span>
          <span className="hidden h-[3px] w-[3px] rounded-full bg-current opacity-50 sm:block" />
          <span>Inglés avanzado B2/C1</span>
          <span className="hidden h-[3px] w-[3px] rounded-full bg-current opacity-50 sm:block" />
          <span>Remoto / Híbrido</span>
        </motion.div>
      </div>

      {/* Borde de scroll: el contenido se funde, sin línea dura. */}
      <div className="scroll-edge" />
      <button
        onClick={() => scrollToSection('experiencia')}
        className="focus-ring absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 rounded-panel px-4 py-2"
        aria-label="Ir a Experiencia"
      >
        <span className="text-[11px] font-semibold uppercase tracking-label text-graphite/[0.5] dark:text-chalk/[0.5]">
          Experiencia
        </span>
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-graphite/[0.52] dark:text-chalk/[0.52]"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </button>
    </section>
  );
}
