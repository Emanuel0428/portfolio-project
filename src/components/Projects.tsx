import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, X, Eye, ChevronLeft, ChevronRight } from 'lucide-react';

type Category = 'ai' | 'ecommerce' | 'webapp' | 'api' | 'mobile';

interface Project {
  id: number;
  title: string;
  /** Monograma para la portada cuando aún no hay capturas del proyecto. */
  mono: string;
  description: string;
  fullDescription: string;
  images: string[];
  tech: string[];
  category: Category;
  links: {
    demo?: string;
    demoLabel?: string;
    github?: string;
  };
  features: string[];
  status: 'completed' | 'in-progress';
}

/** Los tonos de categoría solo codifican tipo de proyecto: nunca texto ni botones. */
const CATEGORY_META: Record<Category, { label: string; from: string; to: string }> = {
  webapp: { label: 'Web App', from: 'rgba(168,85,247,0.42)', to: 'rgba(88,28,135,0.30)' },
  ecommerce: { label: 'E-commerce', from: 'rgba(59,130,246,0.38)', to: 'rgba(30,58,138,0.28)' },
  mobile: { label: 'Mobile', from: 'rgba(48,209,88,0.34)', to: 'rgba(20,83,45,0.28)' },
  ai: { label: 'IA & ML', from: 'rgba(255,159,10,0.34)', to: 'rgba(120,53,15,0.28)' },
  api: { label: 'API', from: 'rgba(148,148,158,0.30)', to: 'rgba(90,90,100,0.22)' },
};

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({});
  const [currentPage, setCurrentPage] = useState(0);
  const reduceMotion = useReducedMotion();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const projects: Project[] = [
    {
      id: 11,
      title: 'Fitally · Nutrición y fitness',
      mono: 'FT',
      description:
        'Producto propio en producción: app multiplataforma de seguimiento nutricional y de entrenamiento, con suscripciones de pago activas.',
      fullDescription:
        'Aplicación multiplataforma de seguimiento nutricional y de entrenamiento, en producción en fitally.mobile con suscripciones de pago activas. Arquitectura de un solo backend con clientes móviles empaquetados en Capacitor, evitando duplicar lógica de negocio entre web y app. Infraestructura, dominio y correo transaccional gestionados de extremo a extremo.',
      images: [],
      tech: ['React', 'TypeScript', 'Capacitor', 'Node.js', 'PostgreSQL', 'Paddle'],
      category: 'mobile',
      links: { demo: 'https://fitally.mobile', demoLabel: 'Ver producto' },
      features: [
        'Un solo backend con clientes iOS y Android empaquetados en Capacitor, sin duplicar lógica de negocio',
        'Monetización con Paddle: checkout, gestión de suscripciones y webhooks que sincronizan la licencia con la cuenta',
        'Seguimiento dual: calorías y macros por un lado, series, repeticiones y progresión por otro',
        'Backend Node.js + PostgreSQL con autenticación segura',
        'Infraestructura, dominio y correo transaccional gestionados de extremo a extremo',
      ],
      status: 'completed',
    },
    {
      id: 10,
      title: 'Sistema de Conciliación Bancaria (DDD)',
      mono: 'CB',
      description:
        'Sistema fullstack para automatización de conciliación bancaria empresarial con Domain-Driven Design y Clean Architecture.',
      fullDescription:
        'Sistema fullstack para automatización de conciliación bancaria empresarial, con 4 Bounded Contexts documentados (Conciliación, Movimientos Bancarios, Movimientos Contables, Auditoría) y Glosario de Lenguaje Ubicuo. Backend en .NET 8 con Clean Architecture y frontend en Next.js 13+ con dashboard de métricas.',
      images: [
        'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800&h=600',
      ],
      tech: ['TypeScript', 'C# (.NET 8)', 'Next.js', 'Entity Framework Core', 'SQL Server', 'DDD', 'CQRS'],
      category: 'webapp',
      links: { github: 'https://github.com/Emanuel0428/Sistema-Conciliacion-BancariaDDD' },
      features: [
        'Backend .NET 8 con Clean Architecture: Domain, Application (CQRS), Infrastructure y API REST',
        'Modelado DDD táctico: Aggregates (ConciliacionAggregate), Value Objects (CuentaPUC, Periodo), Domain Events e interfaces de repositorio',
        '4 Bounded Contexts documentados con Glosario de Lenguaje Ubicuo',
        'Dashboard de métricas y wizard de conciliación en Next.js 13+',
        'Emparejamiento automático y manual de transacciones',
        'Flujo de aprobaciones y reportes con auditoría completa',
      ],
      status: 'completed',
    },
    {
      id: 3,
      title: 'Outside Brand · E-commerce',
      mono: 'OB',
      description:
        'Tienda en línea de ropa urbana y lifestyle, con diseño oscuro moderno y enfoque en rendimiento.',
      fullDescription:
        'Plataforma de comercio electrónico para la marca Outside, con diseño oscuro moderno y enfoque en rendimiento. Desplegada en producción en outside-project.vercel.app, con arquitectura optimizada en Vite, carrito persistente mediante Context API y configuración estricta de TypeScript.',
      images: [
        'https://i.postimg.cc/dtk97sxm/Outside-Mock.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/mr7y2mhY/image.jpg?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/BZFPWjLF/Captura-de-pantalla-2025-06-13-150553.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/xTykCBPT/Captura-de-pantalla-2025-06-13-150807.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/TYXLTTg4/Captura-de-pantalla-2025-06-13-150847.png?auto=format&fit=crop&q=80&w=800&h=600',
      ],
      tech: ['React 18', 'TypeScript', 'Vite', 'TailwindCSS', 'Vercel'],
      category: 'ecommerce',
      links: {
        demo: 'https://outside-project.vercel.app/',
        github: 'https://github.com/Emanuel0428/outside-project',
      },
      features: [
        'Rendimiento Lighthouse 90+: arquitectura optimizada con Vite y lazy loading',
        'Diseño 100% responsivo con TailwindCSS: experiencia fluida en móvil, tablet y escritorio',
        'Context API para estado global con carrito de compras persistente entre rutas',
        'ESLint + TypeScript strict configurados para cero errores en tiempo de compilación',
        'Catálogo de productos por categorías y autenticación de usuarios',
        'Panel administrativo para gestión de inventario',
      ],
      status: 'completed',
    },
    {
      id: 2,
      title: 'All-in-One Fitness App V.1',
      mono: 'AF',
      description:
        'Aplicación colaborativa de fitness con tracking de ejercicios, planes personalizados y métricas de progreso.',
      fullDescription:
        'Aplicación integral de fitness desarrollada en colaboración que combina tracking de ejercicios, planes de entrenamiento personalizados, seguimiento nutricional y análisis de progreso. Incluye tanto frontend como backend API.',
      images: [
        'https://i.postimg.cc/jdZd11YD/Captura-de-pantalla-2025-06-13-191332.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/zGQDzRB5/Captura-de-pantalla-2025-06-13-191441.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/Hkns1tTB/Captura-de-pantalla-2025-06-13-191538.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/tTQXPQWM/Captura-de-pantalla-2025-06-13-191652.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/s2ZjvDQW/Captura-de-pantalla-2025-06-13-191723.png?auto=format&fit=crop&q=80&w=800&h=600',
      ],
      tech: ['TypeScript', 'React', 'JavaScript', 'Node.js', 'Express'],
      category: 'webapp',
      links: {
        demo: 'https://www.allinonefitnessapp.online/',
        github: 'https://github.com/dano796/all-in-one-fitness-app',
      },
      features: [
        'Tracking de ejercicios y rutinas',
        'Planes de entrenamiento personalizados',
        'Seguimiento nutricional',
        'Métricas de progreso avanzadas',
        'API backend robusta',
        'Sincronización en tiempo real',
      ],
      status: 'completed',
    },
    {
      id: 4,
      title: 'TimeLock App',
      mono: 'TL',
      description:
        'App Android híbrida para gestionar el tiempo de pantalla con modo Pomodoro, sistema de tokens, desafíos y bloqueo de aplicaciones.',
      fullDescription:
        'Aplicación móvil para Android construida con React y Capacitor que ayuda a controlar el uso del teléfono. Incluye un modo Pomodoro con fases de enfoque y descanso, un sistema de tokens que recompensa los buenos hábitos, desafíos personalizables, bloqueo nativo de apps y métricas detalladas por hora del día. Publicada en la Play Store.',
      images: [
        'https://i.postimg.cc/L58GZybf/brave-screenshot-emanuel0428-github-io.png',
        'https://i.postimg.cc/6qpFGHmZ/brave-screenshot-emanuel0428-github-io-(1).png',
        'https://i.postimg.cc/90QsqxnR/brave-screenshot-emanuel0428-github-io-(2).png',
      ],
      tech: ['React', 'TypeScript', 'Capacitor', 'Tailwind CSS', 'Android'],
      category: 'mobile',
      links: {
        demo: 'https://emanuel0428.github.io/TimeLockApp/',
        demoLabel: 'Play Store',
        github: 'https://github.com/Emanuel0428/TimeLockApp',
      },
      features: [
        'Modo Pomodoro con fases de enfoque y descanso personalizables',
        'Sistema de tokens: recompensas automáticas por buenos hábitos',
        'Desafíos con motor de evaluación automatizada',
        'Bloqueo nativo de apps con permisos UsageStats y Overlay',
        'Dashboard con métricas detalladas por hora del día',
        'Publicada en Google Play Store',
      ],
      status: 'completed',
    },
    {
      id: 5,
      title: 'Mercados Central',
      mono: 'MC',
      description:
        'Aplicación web de e-commerce para productos frescos de alta calidad con funcionalidades avanzadas.',
      fullDescription:
        'Una plataforma completa de comercio electrónico especializada en productos frescos. Incluye un sistema robusto de gestión de inventario, autenticación JWT, carrito persistente y un panel administrativo para la gestión completa del negocio.',
      images: [
        'https://i.postimg.cc/SKX0DTmb/Captura-de-pantalla-2025-06-13-184721.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/C5gWMwkw/Captura-de-pantalla-2025-06-13-184755.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/ZnxXCXxp/Captura-de-pantalla-2025-06-13-184806.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/Gp6WNFp8/Captura-de-pantalla-2025-06-13-185102.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/nz7ytXsd/Captura-de-pantalla-2025-06-13-185115.png?auto=format&fit=crop&q=80&w=800&h=600',
      ],
      tech: ['TypeScript', 'React', 'Node.js', 'SQLite', 'Express', 'JWT', 'Zustand'],
      category: 'ecommerce',
      links: {
        demo: 'https://mercados-central.vercel.app/',
        github: 'https://github.com/Emanuel0428/mercados-central',
      },
      features: [
        'Gestión completa de productos frescos',
        'Sistema de autenticación JWT',
        'Carrito persistente con Zustand',
        'Panel administrativo completo',
        'Base de datos SQLite optimizada',
        'Checkout y gestión de pedidos',
      ],
      status: 'completed',
    },
    {
      id: 1,
      title: 'FlowForgeAI',
      mono: 'FF',
      description:
        'Asistente inteligente para negocios que brinda estrategias personalizadas según la información recopilada.',
      fullDescription:
        'Una plataforma avanzada de inteligencia artificial diseñada para ayudar a todo tipo de negocios. Utiliza machine learning para analizar datos empresariales y generar estrategias personalizadas que impulsen el crecimiento y la eficiencia operativa.',
      images: [
        'https://i.postimg.cc/sxTwFzJ6/Captura-de-pantalla-2025-06-13-190058.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/htzMYHQs/Captura-de-pantalla-2025-06-13-190144.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/2jGHLdfQ/Captura-de-pantalla-2025-06-13-190153.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/RVbXXMhq/Captura-de-pantalla-2025-06-13-190219.png?auto=format&fit=crop&q=80&w=800&h=600',
        'https://i.postimg.cc/yYNLmJVw/Captura-de-pantalla-2025-06-13-190228.png?auto=format&fit=crop&q=80&w=800&h=600',
      ],
      tech: ['TypeScript', 'React', 'Node.js', 'AI/ML', 'Business Intelligence'],
      category: 'ai',
      links: {
        demo: 'https://flowforge-ai.netlify.app/',
        github: 'https://github.com/Emanuel0428/FlowForgeAI',
      },
      features: [
        'Análisis inteligente de datos empresariales',
        'Generación de estrategias personalizadas',
        'Dashboard interactivo con métricas',
        'Integración con APIs de business intelligence',
        'Reportes automatizados',
        'Interfaz intuitiva para usuarios no técnicos',
      ],
      status: 'completed',
    },
    {
      id: 6,
      title: 'WebApp Restaurante',
      mono: 'WR',
      description:
        'Aplicación web moderna para gestión de restaurantes con funcionalidades de reservas y menús.',
      fullDescription:
        'Sistema integral para la gestión de restaurantes que incluye manejo de menús digitales, sistema de reservas, gestión de mesas y análisis de ventas. Diseñado para optimizar la experiencia tanto del cliente como del personal del restaurante.',
      images: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1559329007-40df8bdfa999?auto=format&fit=crop&q=80&w=800&h=600',
      ],
      tech: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL'],
      category: 'webapp',
      links: { github: 'https://github.com/Emanuel0428/WebApp-Restaurante' },
      features: [
        'Sistema de reservas online',
        'Menús digitales interactivos',
        'Gestión de mesas y personal',
        'Dashboard de analytics',
        'Notificaciones en tiempo real',
        'Integración con sistemas de pago',
      ],
      status: 'completed',
    },
    {
      id: 7,
      title: 'Translation API',
      mono: 'TA',
      description: 'API desarrollada en Python para la traducción automática de archivos PDF y DOCX.',
      fullDescription:
        'API especializada en la traducción de documentos que soporta múltiples formatos de archivo. Utiliza tecnologías modernas de procesamiento de texto y APIs de traducción para ofrecer resultados precisos y rápidos.',
      images: [
        'https://images.unsplash.com/photo-1516397281156-ca07cf9746fc?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1515378791036-0648a814c963?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=800&h=600',
      ],
      tech: ['Python', 'FastAPI', 'NLP', 'PDF Processing', 'DOCX'],
      category: 'api',
      links: { github: 'https://github.com/Emanuel0428/translation_api' },
      features: [
        'Soporte para archivos PDF y DOCX',
        'Múltiples idiomas de traducción',
        'Procesamiento batch de documentos',
        'API RESTful bien documentada',
        'Preservación de formato original',
        'Respuestas rápidas y precisas',
      ],
      status: 'completed',
    },
    {
      id: 8,
      title: 'Generador de Ideas de Videos',
      mono: 'GV',
      description:
        'Sistema de IA para creación de contenido usando web scraping de tendencias y análisis predictivo.',
      fullDescription:
        'Un sistema completamente automatizado que genera ideas de videos optimizadas para diferentes redes sociales usando Inteligencia Artificial, web scraping de tendencias reales y análisis predictivo de viralidad. Utiliza Gemini 2.0 Flash para generar contenido de alta calidad con múltiples tipos de contenido por red social.',
      images: [
        'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800&h=600',
      ],
      tech: ['Python', 'Gemini AI', 'Web Scraping', 'Pandas', 'OpenPyXL'],
      category: 'ai',
      links: { github: 'https://github.com/Emanuel0428/Generador-Ideas-Videos' },
      features: [
        'Generación inteligente con Gemini 2.0 Flash',
        'Web scraping de tendencias en tiempo real',
        'Optimización por red social (TikTok, YouTube, Instagram)',
        'Análisis predictivo de viralidad (score 70-95)',
        'Exportación profesional a Excel con 4 hojas',
        'Sistema de puntuación automático de calidad',
      ],
      status: 'completed',
    },
    {
      id: 9,
      title: 'Match Cut Generator',
      mono: 'MG',
      description:
        'Generador de videos con efectos de texto dinámicos y transiciones suaves usando múltiples proveedores de IA.',
      fullDescription:
        'Un generador avanzado de videos con efectos de texto dinámicos, enfocado en crear transiciones suaves y efectos visuales atractivos. Incluye interfaz web intuitiva, efectos visuales avanzados como desenfoque radial y gaussiano, texturas de fondo predefinidas y soporte para múltiples proveedores de IA como Mistral, Google Gemini, Anthropic Claude y DeepSeek.',
      images: [
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=600',
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800&h=600',
      ],
      tech: ['Python', 'Flask', 'FFmpeg', 'HTML/CSS', 'Multiple AI APIs'],
      category: 'ai',
      links: { github: 'https://github.com/Emanuel0428/Match_cut' },
      features: [
        'Interfaz web intuitiva con diseño moderno',
        'Efectos visuales avanzados (desenfoque radial y gaussiano)',
        'Múltiples proveedores de IA (Mistral, Gemini, Claude, DeepSeek)',
        'Texturas de fondo predefinidas y colores personalizables',
        'Dimensiones de video y FPS ajustables',
        'Sistema robusto de manejo de errores',
      ],
      status: 'completed',
    },
  ];

  const filters = [
    { id: 'all', label: 'Todos' },
    { id: 'ai', label: 'IA & ML' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'webapp', label: 'Web Apps' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'api', label: 'APIs' },
  ];

  const filteredProjects =
    selectedFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === selectedFilter);

  const [isMobile, setIsMobile] = React.useState(() => window.innerWidth < 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const PROJECTS_PER_PAGE = isMobile ? 3 : 6;
  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE);
  const startIndex = currentPage * PROJECTS_PER_PAGE;
  const endIndex = startIndex + PROJECTS_PER_PAGE;
  const currentProjects = filteredProjects.slice(startIndex, endIndex);

  const nextPage = () => {
    if (currentPage < totalPages - 1) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  // Vuelve a la primera página cuando cambia el filtro.
  React.useEffect(() => {
    setCurrentPage(0);
  }, [selectedFilter]);

  // Carrusel de capturas al pasar el cursor.
  const intervalRefs = React.useRef<{ [key: number]: ReturnType<typeof setInterval> }>({});

  const handleProjectHover = (projectId: number) => {
    setHoveredProject(projectId);
    const project = projects.find((p) => p.id === projectId);
    if (!project || project.images.length < 2 || reduceMotion) return;

    intervalRefs.current[projectId] = setInterval(() => {
      setCurrentImageIndex((prev) => ({
        ...prev,
        [projectId]: ((prev[projectId] || 0) + 1) % project.images.length,
      }));
    }, 1500);
  };

  const handleProjectLeave = (projectId: number) => {
    setHoveredProject(null);
    const intervalId = intervalRefs.current[projectId];
    if (intervalId) {
      clearInterval(intervalId);
      delete intervalRefs.current[projectId];
    }
    setCurrentImageIndex((prev) => ({ ...prev, [projectId]: 0 }));
  };

  React.useEffect(() => {
    const refs = intervalRefs.current;
    return () => Object.values(refs).forEach(clearInterval);
  }, []);

  const getCurrentImage = (project: Project) => project.images[currentImageIndex[project.id] || 0];

  const rise = (delay: number) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0 },
    transition: { type: 'spring' as const, bounce: 0, duration: 0.7, delay },
  });

  return (
    <section id="proyectos" ref={ref} className="section-container relative">
      <div className="relative z-10">
        <motion.div
          {...rise(0)}
          className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="flex flex-col gap-3">
            <span className="section-label">Trabajo</span>
            <h2 className="section-title">Proyectos</h2>
            <p className="section-lead max-w-lg text-pretty">
              Producto propio en producción, arquitectura de dominio, e-commerce, apps móviles y
              automatización con IA.
            </p>
          </div>
          <span className="shrink-0 font-mono text-[13px] text-graphite/[0.52] dark:text-chalk/[0.52]">
            {filteredProjects.length} {filteredProjects.length === 1 ? 'proyecto' : 'proyectos'}
          </span>
        </motion.div>

        {/* Filtros */}
        <motion.div {...rise(0.08)} className="mb-6 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const count =
              filter.id === 'all'
                ? projects.length
                : projects.filter((p) => p.category === filter.id).length;
            const isActive = selectedFilter === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                aria-pressed={isActive}
                className={`pressable focus-ring inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] tracking-snug transition-colors duration-150 ${
                  isActive
                    ? 'border border-primary-700/[0.35] bg-primary-700/[0.14] font-semibold text-primary-700 dark:border-primary-500/[0.36] dark:bg-primary-500/[0.18] dark:text-primary-200'
                    : 'control font-medium text-graphite/[0.62] hover:text-graphite dark:text-chalk/[0.60] dark:hover:text-chalk'
                }`}
              >
                <span>{filter.label}</span>
                <span className="font-mono text-[11px] opacity-60">{count}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Paginación: anterior / puntos / siguiente + rango visible */}
        <motion.div {...rise(0.14)} className="mb-8 flex items-center justify-between gap-3">
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            aria-label="Página anterior"
            className={`pressable focus-ring inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-[14px] font-medium tracking-snug ${
              currentPage === 0
                ? 'cursor-not-allowed bg-black/[0.03] text-graphite/[0.3] dark:bg-white/[0.04] dark:text-chalk/[0.28]'
                : 'control text-graphite dark:text-chalk'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i)}
                  aria-label={`Ir a la página ${i + 1}`}
                  aria-current={i === currentPage ? 'true' : undefined}
                  className={`h-3 rounded-full transition-all duration-[280ms] ease-spring ${
                    i === currentPage
                      ? 'w-6 bg-primary-700 dark:bg-primary-500'
                      : 'w-3 bg-graphite/20 hover:bg-graphite/35 dark:bg-chalk/20 dark:hover:bg-chalk/35'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-[12px] text-graphite/[0.52] dark:text-chalk/[0.52]">
              {startIndex + 1}–{Math.min(endIndex, filteredProjects.length)} de{' '}
              {filteredProjects.length}
            </span>
          </div>

          <button
            onClick={nextPage}
            disabled={currentPage >= totalPages - 1}
            aria-label="Página siguiente"
            className={`pressable focus-ring inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-[14px] font-medium tracking-snug ${
              currentPage >= totalPages - 1
                ? 'cursor-not-allowed bg-black/[0.03] text-graphite/[0.3] dark:bg-white/[0.04] dark:text-chalk/[0.28]'
                : 'control text-graphite dark:text-chalk'
            }`}
          >
            <span className="hidden sm:inline">Siguiente</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </motion.div>

        {/* Grilla */}
        <motion.div {...rise(0.2)} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {currentProjects.map((project) => {
              const meta = CATEGORY_META[project.category];
              const image = getCurrentImage(project);
              return (
                <motion.button
                  key={project.id}
                  layout
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                  onMouseEnter={() => handleProjectHover(project.id)}
                  onMouseLeave={() => handleProjectLeave(project.id)}
                  onClick={() => setSelectedProject(project)}
                  className="surface liftable focus-ring group flex h-full flex-col overflow-hidden text-left"
                >
                  {/* Portada */}
                  <div className="relative aspect-video shrink-0 overflow-hidden">
                    {image ? (
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={`${project.id}-${currentImageIndex[project.id] || 0}`}
                          src={image}
                          alt={`${project.title} — vista ${(currentImageIndex[project.id] || 0) + 1}`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                          initial={{ opacity: 0 }}
                          animate={{
                            opacity: 1,
                            scale: hoveredProject === project.id && !reduceMotion ? 1.04 : 1,
                          }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.4 }}
                        />
                      </AnimatePresence>
                    ) : (
                      // Sin capturas todavía: plaqueta con monograma, no una imagen rota.
                      <div
                        className="flex h-full w-full items-end p-5"
                        style={{ background: `linear-gradient(146deg, ${meta.from}, ${meta.to})` }}
                      >
                        <span className="font-mono text-[44px] font-medium leading-none tracking-title text-white/30">
                          {project.mono}
                        </span>
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />

                    <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-control">
                      {meta.label}
                    </span>

                    {project.images.length > 1 && (
                      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
                        {project.images.map((_, index) => (
                          <span
                            key={index}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              index === (currentImageIndex[project.id] || 0)
                                ? 'w-4 bg-white'
                                : 'w-1.5 bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    )}

                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/40 px-2 py-1 text-[11px] text-white backdrop-blur-control md:hidden">
                      <Eye className="h-3 w-3" />
                      Ver detalles
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <h3 className="text-[18px] font-semibold leading-snug tracking-snug text-pretty text-graphite dark:text-chalk">
                      {project.title}
                    </h3>
                    <p className="line-clamp-3 flex-1 text-[14px] leading-[1.55] text-pretty text-graphite/[0.6] dark:text-chalk/[0.52]">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-black/[0.05] bg-black/[0.03] px-2 py-1 font-mono text-[10.5px] text-graphite/[0.6] dark:border-white/[0.06] dark:bg-white/[0.05] dark:text-chalk/[0.56]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="rounded-lg px-2 py-1 font-mono text-[10.5px] text-graphite/[0.45] dark:text-chalk/[0.42]">
                          +{project.tech.length - 3}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex items-center gap-4 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">
                      {project.links.demo && (
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary-700 dark:text-primary-400">
                          <ExternalLink className="h-3.5 w-3.5" />
                          {project.links.demoLabel || 'Demo'}
                        </span>
                      )}
                      {project.links.github && (
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-graphite/[0.55] dark:text-chalk/[0.5]">
                          <Github className="h-3.5 w-3.5" />
                          Código
                        </span>
                      )}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detalle: aparece anclado, se atenúa el fondo. */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-control"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-card bg-chalk shadow-2xl dark:bg-[#101014]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar"
                className="pressable focus-ring absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-control hover:bg-black/60"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-1 flex-col overflow-y-auto md:grid md:grid-cols-2 md:overflow-hidden">
                <div className="relative aspect-video w-full shrink-0 md:aspect-auto md:min-h-full">
                  {selectedProject.images[0] ? (
                    <img
                      src={selectedProject.images[0]}
                      alt={selectedProject.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full items-end p-8"
                      style={{
                        background: `linear-gradient(146deg, ${CATEGORY_META[selectedProject.category].from}, ${CATEGORY_META[selectedProject.category].to})`,
                      }}
                    >
                      <span className="font-mono text-[72px] font-medium leading-none tracking-title text-white/30">
                        {selectedProject.mono}
                      </span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                <div className="flex flex-col p-6 md:overflow-y-auto md:p-8">
                  <div className="mb-3 flex flex-wrap items-start gap-2">
                    <h3 className="text-[24px] font-semibold leading-tight tracking-card text-graphite dark:text-chalk md:text-[28px]">
                      {selectedProject.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-[#30d158]/15 px-2.5 py-1 text-[11.5px] font-semibold text-[#1a7f37] dark:text-[#4ade80]">
                      {selectedProject.status === 'completed' ? 'Completado' : 'En progreso'}
                    </span>
                  </div>

                  <p className="mb-6 text-[15px] leading-[1.62] text-pretty text-graphite/[0.64] dark:text-chalk/[0.6]">
                    {selectedProject.fullDescription}
                  </p>

                  <div className="mb-6">
                    <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-label text-graphite/[0.5] dark:text-chalk/[0.5]">
                      Características
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {selectedProject.features.map((feature) => (
                        <li key={feature} className="grid grid-cols-[6px_minmax(0,1fr)] gap-3">
                          <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-primary-700 dark:bg-primary-500" />
                          <span className="text-[14px] leading-[1.55] text-graphite/[0.66] dark:text-chalk/[0.62]">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-7">
                    <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-label text-graphite/[0.5] dark:text-chalk/[0.5]">
                      Tecnologías
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-black/[0.05] bg-black/[0.03] px-2.5 py-1 font-mono text-[11.5px] text-graphite/[0.62] dark:border-white/[0.07] dark:bg-white/[0.055] dark:text-chalk/[0.62]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-3">
                    {selectedProject.links.demo && (
                      <a
                        href={selectedProject.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pressable focus-ring inline-flex h-11 items-center gap-2 rounded-full bg-primary-700 px-5 text-[14.5px] font-semibold tracking-snug text-white dark:bg-primary-500"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>{selectedProject.links.demoLabel || 'Ver demo'}</span>
                      </a>
                    )}
                    {selectedProject.links.github && (
                      <a
                        href={selectedProject.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="control pressable focus-ring inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-medium tracking-snug text-graphite dark:text-chalk"
                      >
                        <Github className="h-4 w-4" />
                        <span>Ver código</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
