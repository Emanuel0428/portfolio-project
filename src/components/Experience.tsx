import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check } from 'lucide-react';

interface Experience {
  title: string;
  company: string;
  period: string;
  meta: string;
  current: boolean;
  description: string;
  achievements: string[];
  metrics?: { value: string; label: string }[];
  technologies: string[];
}

const experiences: Experience[] = [
  {
    title: 'Desarrollador Full Stack & QA',
    company: 'Nheo · SaaS para call centers',
    period: 'May 2026 — Presente',
    meta: 'Startup · Remoto',
    current: true,
    description:
      'Desarrollo y aseguramiento de calidad en plataforma multi-tenant SaaS para call centers, con infraestructura cloud en AWS.',
    achievements: [
      'Módulo de billing completo: lógica de facturación, integración con base de datos y cobertura de pruebas end-to-end',
      'Suite de pruebas unitarias y automatizadas que garantiza estabilidad en una arquitectura multi-tenant de alta criticidad',
      'Revisión de Pull Requests con feedback técnico, asegurando estándares de calidad en todo el código base',
    ],
    technologies: [
      'Next.js',
      'Express',
      'PostgreSQL',
      'Docker Compose',
      'AWS EC2 + RDS',
      'CI/CD',
      'GitHub Actions',
    ],
  },
  {
    title: 'Desarrollador Full Stack',
    company: 'Cyclops SAS · Consultoría tecnológica',
    period: 'Jun 2026 — Presente',
    meta: 'Híbrido · Medellín',
    current: true,
    description:
      'Desarrollo fullstack e integración de IA en soluciones de producto para clientes de logística, Fintech y agro, en paralelo con el rol en Nheo.',
    achievements: [
      'Servicios backend en .NET 8 con Clean Architecture para el módulo de trazabilidad de rutas logísticas: endpoints REST, modelado de datos y diccionario del dominio (viajes finca–bodega)',
      'Diagnóstico y corrección de defectos en producción —errores 400 por validación, excepciones de referencia nula y consultas SQL sobre PostgreSQL— estabilizando el flujo de creación de rutas',
      'Integración de modelos LLM vía API dentro de las soluciones entregadas al cliente',
    ],
    technologies: ['.NET 8', 'C#', 'TypeScript', 'React / Next.js', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    title: 'Desarrollador Full Stack Freelance',
    company: 'Clínica Smiley · Sector salud',
    period: 'Mar 2025 — Jul 2025',
    meta: 'Freelance · Medellín',
    current: false,
    description:
      'Plataforma web integral para gestión de citas médicas y administración interna de la clínica.',
    achievements: [
      'Plataforma completa en React 18 + TypeScript + Node.js + PostgreSQL: agendamiento de citas, historial de pacientes y panel administrativo',
      'API REST con autenticación JWT, control de acceso por roles (recepción / profesional / administrador) y validación de datos en servidor',
      'Optimización de las consultas de mayor volumen mediante indexación en PostgreSQL',
    ],
    metrics: [
      { value: '−45%', label: 'errores administrativos' },
      { value: '+35%', label: 'confirmación de citas' },
      { value: '+50%', label: 'velocidad de consultas' },
    ],
    technologies: ['React 18', 'TypeScript', 'Node.js', 'PostgreSQL', 'JWT'],
  },
  {
    title: 'Ingeniería en Sistemas e Informática',
    company: 'Universidad Pontificia Bolivariana',
    period: 'Ene 2023 — Presente',
    meta: 'Académico · Medellín',
    current: false,
    description:
      'Énfasis en arquitectura, bases de datos y desarrollo de aplicaciones. Complementada con Técnico en Sistemas con enfoque en Desarrollo de Software, SENA Envigado (2019 — 2021).',
    achievements: [],
    technologies: ['DDD', 'Clean Architecture', 'CQRS', 'SOLID', 'Java · C# · Python'],
  },
];

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const reduceMotion = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0 },
    transition: { type: 'spring' as const, bounce: 0, duration: 0.7, delay },
  });

  return (
    <section id="experiencia" ref={ref} className="section-container relative">
      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div {...rise(0)} className="mb-14 flex flex-col gap-3">
          <span className="section-label">Trayectoria</span>
          <h2 className="section-title">Experiencia</h2>
          <p className="section-lead max-w-xl text-pretty">
            Dos roles de producto en paralelo, trabajo freelance en salud y formación en ingeniería
            de software.
          </p>
        </motion.div>

        <div className="flex flex-col gap-5">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              {...rise(0.1 + index * 0.08)}
              className="grid grid-cols-[26px_minmax(0,1fr)] gap-5 sm:grid-cols-[40px_minmax(0,1fr)] sm:gap-6"
            >
              {/* Raíl: nodo en acento solo para lo vigente. */}
              <div className="flex flex-col items-center pt-8">
                <span
                  className={`block h-[11px] w-[11px] shrink-0 rounded-full ${
                    exp.current
                      ? 'bg-primary-700 shadow-[0_0_0_5px_rgba(126,34,206,0.16)] dark:bg-primary-500 dark:shadow-[0_0_0_5px_rgba(168,85,247,0.16)]'
                      : 'bg-graphite/25 shadow-[0_0_0_5px_rgba(0,0,0,0.04)] dark:bg-chalk/25 dark:shadow-[0_0_0_5px_rgba(255,255,255,0.05)]'
                  }`}
                />
                {index < experiences.length - 1 && (
                  <span className="mt-2 w-px flex-1 bg-gradient-to-b from-black/[0.12] to-black/[0.03] dark:from-white/[0.12] dark:to-white/[0.03]" />
                )}
              </div>

              <div
                className={`${
                  exp.current ? 'surface' : 'surface-soft'
                } liftable mb-6 p-6 sm:p-8`}
              >
                <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="text-[20px] font-semibold leading-tight tracking-card text-graphite dark:text-chalk sm:text-[25px]">
                      {exp.title}
                    </h3>
                    <span
                      className={`text-[14px] font-medium tracking-snug sm:text-[15px] ${
                        exp.current
                          ? 'text-primary-700 dark:text-primary-400'
                          : 'text-graphite/[0.56] dark:text-chalk/[0.56]'
                      }`}
                    >
                      {exp.company}
                    </span>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                    <span className="font-mono text-[12px] font-medium text-graphite/[0.52] dark:text-chalk/[0.52]">
                      {exp.period}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${
                        exp.current
                          ? 'bg-primary-700/[0.10] text-primary-700 dark:bg-primary-500/[0.14] dark:text-primary-300'
                          : 'bg-black/[0.04] text-graphite/[0.58] dark:bg-white/[0.06] dark:text-chalk/[0.58]'
                      }`}
                    >
                      {exp.meta}
                    </span>
                  </div>
                </div>

                <p className="mb-5 text-[15px] leading-[1.62] text-pretty text-graphite/[0.64] dark:text-chalk/[0.58] sm:text-[15.5px]">
                  {exp.description}
                </p>

                {exp.metrics && (
                  <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {exp.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-control border border-black/[0.05] bg-black/[0.02] p-4 dark:border-white/[0.06] dark:bg-white/[0.04]"
                      >
                        <div className="text-[27px] font-semibold leading-none tracking-title text-graphite dark:text-chalk">
                          {m.value}
                        </div>
                        <div className="mt-1.5 text-[12.5px] leading-snug text-graphite/[0.56] dark:text-chalk/[0.52]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {exp.achievements.length > 0 && (
                  <ul className="mb-5 flex flex-col gap-2.5">
                    {exp.achievements.map((achievement) => (
                      <li key={achievement} className="grid grid-cols-[16px_minmax(0,1fr)] gap-2.5">
                        <Check className="mt-[3px] h-4 w-4 text-primary-700 dark:text-primary-500" />
                        <span className="text-[14.5px] leading-[1.55] text-graphite/[0.7] dark:text-chalk/[0.7]">
                          {achievement}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-black/[0.05] bg-black/[0.03] px-2.5 py-1 font-mono text-[11.5px] text-graphite/[0.62] dark:border-white/[0.07] dark:bg-white/[0.055] dark:text-chalk/[0.62]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
