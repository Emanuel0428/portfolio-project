import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Check, TrendingUp, Github } from 'lucide-react';

const values = [
  {
    icon: Code2,
    title: 'Excelencia técnica',
    description:
      'Código limpio, escalable y mantenible aplicando principios SOLID, DDD y arquitecturas limpias.',
  },
  {
    icon: Check,
    title: 'Calidad como cultura',
    description:
      'Pruebas unitarias y automatizadas, revisión rigurosa de PRs y CI/CD: la calidad es parte del proceso, no un extra.',
  },
  {
    icon: TrendingUp,
    title: 'Producto, no solo código',
    description:
      'Mantengo un producto propio en producción con pagos reales: infraestructura, dominio, monetización y soporte de extremo a extremo.',
  },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const reduceMotion = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0 },
    transition: { type: 'spring' as const, bounce: 0, duration: 0.7, delay },
  });

  return (
    <section id="sobre-mí" ref={ref} className="section-container relative">
      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div {...rise(0)} className="mb-12 flex flex-col gap-3">
          <span className="section-label">Contexto</span>
          <h2 className="section-title">Sobre mí</h2>
        </motion.div>

        <div className="grid items-start gap-5 lg:grid-cols-[1.15fr_1fr]">
          <motion.div {...rise(0.1)} className="surface flex flex-col gap-4 p-7 sm:p-9">
            <p className="text-[16px] leading-[1.68] text-pretty text-graphite/[0.72] dark:text-chalk/[0.72]">
              Soy <strong className="font-semibold text-graphite dark:text-chalk">Emanuel Londoño</strong>,
              Desarrollador Full Stack en{' '}
              <strong className="font-semibold text-graphite dark:text-chalk">TypeScript y .NET 8</strong>.
              Trabajo en dos entornos de producto a la vez: en{' '}
              <strong className="font-semibold text-graphite dark:text-chalk">Nheo</strong> desarrollo el
              módulo de billing y lidero el aseguramiento de calidad de una plataforma multi-tenant sobre
              AWS; en <strong className="font-semibold text-graphite dark:text-chalk">Cyclops SAS</strong>{' '}
              construyo servicios backend y integro IA en soluciones para clientes de logística, Fintech y
              agro.
            </p>
            <p className="text-[16px] leading-[1.68] text-pretty text-graphite/[0.6] dark:text-chalk/[0.56]">
              En paralelo mantengo{' '}
              <strong className="font-semibold text-graphite dark:text-chalk">Fitally</strong>, un producto
              propio en producción con suscripciones de pago activas: un solo backend, clientes móviles en
              Capacitor y monetización con Paddle, gestionado de extremo a extremo.
            </p>
            <p className="text-[16px] leading-[1.68] text-pretty text-graphite/[0.6] dark:text-chalk/[0.56]">
              Estudio Ingeniería en Sistemas e Informática en la Universidad Pontificia Bolivariana de
              Medellín, donde profundizo en DDD, Clean Architecture, CQRS y principios SOLID — fundamentos
              que aplico en proyectos reales como mi Sistema de Conciliación Bancaria.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {['Inglés B2/C1', 'Remoto / Híbrido', 'Medellín, Colombia'].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full border border-black/[0.06] bg-black/[0.03] px-3.5 py-2 text-[13px] font-medium text-graphite/[0.62] dark:border-white/[0.07] dark:bg-white/[0.05] dark:text-chalk/[0.62]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="flex flex-col gap-3">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                {...rise(0.16 + index * 0.06)}
                className="surface-soft liftable grid grid-cols-[40px_minmax(0,1fr)] items-start gap-4 p-5 sm:p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary-700/[0.18] bg-primary-700/[0.10] dark:border-primary-500/[0.22] dark:bg-primary-500/[0.16]">
                  <value.icon className="h-[19px] w-[19px] text-primary-700 dark:text-primary-400" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[16px] font-semibold tracking-snug text-graphite dark:text-chalk">
                    {value.title}
                  </span>
                  <span className="text-[14px] leading-[1.55] text-pretty text-graphite/[0.58] dark:text-chalk/[0.52]">
                    {value.description}
                  </span>
                </div>
              </motion.div>
            ))}

            <motion.a
              {...rise(0.34)}
              href="https://github.com/Emanuel0428"
              target="_blank"
              rel="noopener noreferrer"
              className="control pressable focus-ring inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full text-[15px] font-medium tracking-snug text-graphite dark:text-chalk"
            >
              <Github className="h-[18px] w-[18px]" />
              <span>Ver mi GitHub</span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
