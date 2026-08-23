import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Group {
  name: string;
  hint: string;
  items: string[];
  /** Se destaca en acento el grupo que diferencia el perfil. */
  accent?: boolean;
}

const groups: Group[] = [
  {
    name: 'Frontend',
    hint: 'Interfaz y experiencia',
    items: ['React 18', 'Next.js 13+', 'TypeScript', 'React Native', 'Vite', 'TailwindCSS', 'Context API'],
  },
  {
    name: 'Backend',
    hint: 'Lógica y APIs',
    items: ['Node.js', 'Express', '.NET 8 / C#', 'Python', 'FastAPI', 'REST APIs', 'JWT'],
  },
  {
    name: 'Bases de datos',
    hint: 'Modelado y optimización',
    items: ['PostgreSQL', 'MongoDB', 'SQL Server', 'SQLite', 'Indexación'],
  },
  {
    name: 'Arquitectura',
    hint: 'Cómo se sostiene el sistema',
    items: ['DDD', 'Clean Architecture', 'CQRS', 'SOLID', 'Multi-tenant SaaS'],
  },
  {
    name: 'QA y Testing',
    hint: 'La calidad es parte del proceso',
    items: ['Pruebas unitarias', 'Pruebas automatizadas', 'Revisión de PRs', 'CI/CD'],
    accent: true,
  },
  {
    name: 'DevOps y Cloud',
    hint: 'Despliegue y operación',
    items: ['Docker', 'Docker Compose', 'AWS EC2 + RDS', 'GitHub Actions', 'Vercel', 'Capacitor'],
  },
];

export default function Technologies() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const reduceMotion = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0 },
    transition: { type: 'spring' as const, bounce: 0, duration: 0.7, delay },
  });

  return (
    <section id="tecnologías" ref={ref} className="section-container relative">
      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div {...rise(0)} className="mb-12 flex flex-col gap-3">
          <span className="section-label">Herramientas</span>
          <h2 className="section-title">Tecnologías</h2>
          <p className="section-lead max-w-xl text-pretty">
            El stack con el que trabajo hoy, agrupado por la parte del sistema donde vive.
          </p>
        </motion.div>

        <div className="flex flex-col">
          {groups.map((group, index) => (
            <motion.div
              key={group.name}
              {...rise(0.08 + index * 0.06)}
              className={`grid grid-cols-1 gap-4 py-6 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-7 ${
                index < groups.length - 1
                  ? 'border-b border-black/[0.06] dark:border-white/[0.06]'
                  : ''
              }`}
            >
              <div className="flex flex-col gap-1">
                <span className="text-[16px] font-semibold tracking-snug text-graphite dark:text-chalk">
                  {group.name}
                </span>
                <span className="text-[13px] text-graphite/[0.52] dark:text-chalk/[0.52]">
                  {group.hint}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`liftable inline-flex h-11 items-center rounded-control px-4 text-[14.5px] font-medium tracking-snug ${
                      group.accent
                        ? 'border border-primary-700/[0.22] bg-primary-700/[0.10] text-primary-700 dark:border-primary-500/[0.22] dark:bg-primary-500/[0.14] dark:text-primary-200'
                        : 'border border-black/[0.06] bg-black/[0.03] text-graphite/[0.82] dark:border-white/[0.08] dark:bg-white/[0.055] dark:text-chalk/[0.82]'
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          {...rise(0.5)}
          className="mt-8 text-[14px] text-graphite/[0.52] dark:text-chalk/[0.52]"
        >
          Idiomas: español nativo · inglés avanzado B2.
        </motion.p>
      </div>
    </section>
  );
}
