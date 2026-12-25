import type { TechIcon } from './techIcons';

export const EMAIL = 'emanuelosorio0428@gmail.com';
export const GITHUB_URL = 'https://github.com/Emanuel0428';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/emanuel-l-835315174/';

export const highlights = [
  {
    title: 'Dos productos a la vez',
    text: 'Entrego y reviso código cada semana en equipos y dominios distintos.',
  },
  {
    title: 'La seguridad empieza en el CI',
    text: 'Escaneo en cada PR, tokens cortos y webhooks firmados.',
  },
  {
    title: 'Infraestructura como código',
    text: 'AWS con CDK y Terraform, entornos separados y CI fijado por versión.',
  },
];

export interface Area {
  label: string;
  title: string;
  text: string;
  tech: TechIcon[];
}

export const areas: Area[] = [
  {
    label: '設計',
    title: 'Backend y arquitectura',
    text: 'Diseño APIs y servicios para productos multi-tenant: cada cliente con su contexto, sus datos aislados y sus tareas programadas. Cuando un módulo crece de más, lo ordeno con una sola regla de negocio por dominio.',
    tech: ['typescript', 'nodedotjs', 'nestjs', 'dotnet', 'python', 'postgresql'],
  },
  {
    label: 'セキュリティ',
    title: 'Seguridad de aplicaciones',
    text: 'Pongo la seguridad en el flujo de trabajo: escaneo de secretos y de código en cada PR, tokens de acceso cortos con refresh rotativo y webhooks de pago que exigen firma. También cierro buckets públicos y saco los secretos de los logs.',
    tech: ['githubactions', 'dependabot', 'stripe'],
  },
  {
    label: '品質',
    title: 'Pruebas y evaluación',
    text: 'Hago que las pruebas decidan: un PR no se fusiona si falla la suite. Para los agentes de IA armo compuertas de evaluación con casos de referencia, y reviso a diario el código de mis compañeros.',
    tech: ['vitest', 'typescript', 'python'],
  },
  {
    label: '運用',
    title: 'DevOps y nube',
    text: 'Despliego en AWS con infraestructura como código en CDK y Terraform, con entornos separados, credenciales por OIDC y acciones de CI fijadas por versión.',
    tech: ['amazonwebservices', 'awslambda', 'terraform', 'docker', 'githubactions'],
  },
  {
    label: '人工知能',
    title: 'Agentes de IA',
    text: 'Construyo agentes que ayudan con CVs, entrevistas y ofertas de empleo, con guardrails para que no inventen datos y con el costo de cada llamada al modelo medido por cliente.',
    tech: ['langchain', 'python', 'amazonwebservices'],
  },
  {
    label: '決済',
    title: 'Pagos y suscripciones',
    text: 'He integrado Stripe, MercadoPago, Paddle y RevenueCat. Valido montos en el servidor, sincronizo suscripciones con cada cuenta y cubro los casos difíciles, como borrar una cuenta con un pago pendiente.',
    tech: ['stripe', 'nodedotjs', 'postgresql'],
  },
];

export const jobs = [
  {
    period: 'may 2026 — hoy',
    org: 'Nheo',
    role: 'Full Stack y QA · startup SaaS · remoto',
    text: 'Trabajo en dos productos: una plataforma multi-tenant de llamadas salientes para equipos de ventas, y Next 360, una plataforma de carrera con agentes de IA. Me encargo de billing, del dialer, de agentes e infraestructura en AWS, y reviso los PRs del equipo.',
  },
  {
    period: 'jun 2026 — hoy',
    org: 'Cyclops SAS',
    role: 'Full Stack · consultoría · híbrido',
    text: 'Mantengo los backends de dos clientes, una plataforma de salud y un marketplace. Endurezco la seguridad, conecto pagos y reorganizo módulos completos. También construyo servicios .NET 8 para logística.',
  },
  {
    period: 'mar — jul 2025',
    org: 'Clínica Smiley',
    role: 'Full Stack · freelance',
    text: 'Hice la plataforma de citas, historial y panel administrativo con React, Node.js y PostgreSQL. Bajó los errores administrativos un 45 % y subió la confirmación de citas un 35 %.',
  },
];

export const projects = [
  {
    href: 'https://fitally.mobile',
    label: 'EN PRODUCCIÓN · iOS, ANDROID Y WEB',
    title: 'Fitally',
    text: 'App de nutrición y entrenamiento con suscripciones. Me enfoco en seguridad de datos, pagos y la experiencia móvil.',
    featured: true,
  },
  {
    href: 'https://github.com/CodeBeamOrg/CodeBeam.MudBlazor.Extensions',
    label: 'OPEN SOURCE · C# · BLAZOR',
    title: 'CodeBeam.MudBlazor.Extensions',
    text: 'Librería de componentes muy usada en Blazor. Corregí el DateWheelPicker para MudBlazor 9.',
    featured: false,
  },
  {
    href: 'https://github.com/dano796/react-algo',
    label: 'OPEN SOURCE · REACT',
    title: 'react-algo',
    text: 'Fondos animados para React. Mejoré el rendimiento del canvas y el build.',
    featured: false,
  },
  {
    href: 'https://github.com/Emanuel0428/Sistema-Conciliacion-BancariaDDD',
    label: 'DDD · .NET 8 · NEXT.JS',
    title: 'Conciliación Bancaria',
    text: 'Cuatro bounded contexts, CQRS y Clean Architecture.',
    featured: false,
  },
];

export const stack: TechIcon[] = [
  'typescript', 'react', 'nextdotjs', 'nodedotjs', 'nestjs', 'dotnet', 'python',
  'postgresql', 'mongodb', 'docker', 'amazonwebservices', 'terraform', 'githubactions', 'tailwindcss',
];

export const certifications = [
  'Claude Code in Action · Anthropic · 2026',
  'Fundamentos de la ciberseguridad · Google · 2026',
  'watsonx.data y watsonx Orchestrate · IBM · 2026',
  'Lógica de programación con JavaScript · Alura Latam · 2024',
];
