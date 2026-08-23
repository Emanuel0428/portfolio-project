import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, Code2, Home, User, Briefcase, Settings, Mail, FolderGit2 } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const menuItems = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'experiencia', label: 'Experiencia', icon: Briefcase },
  { id: 'proyectos', label: 'Proyectos', icon: FolderGit2 },
  { id: 'tecnologías', label: 'Tecnologías', icon: Settings },
  { id: 'sobre-mí', label: 'Sobre mí', icon: User },
  { id: 'contacto', label: 'Contacto', icon: Mail },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [isVisible, setIsVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 50) {
        setIsVisible(false);
        setIsMenuOpen(false);
      } else if (y > 150) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsMenuOpen(false);
      }
    };

    let timeoutId: ReturnType<typeof setTimeout>;
    const throttled = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleScroll, 10);
    };

    window.addEventListener('scroll', throttled, { passive: true });
    return () => {
      window.removeEventListener('scroll', throttled);
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      for (let i = menuItems.length - 1; i >= 0; i--) {
        const section = document.getElementById(menuItems[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(menuItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0 }}
      transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
      className="fixed inset-x-0 top-0 z-50 px-4 py-3"
    >
      <div className="mx-auto max-w-7xl">
        <div className="chrome relative rounded-card">
          <div className="flex items-center justify-between px-5 py-3">
            <button
              onClick={() => scrollToSection('inicio')}
              className="pressable focus-ring flex items-center gap-2.5 rounded-full px-1"
            >
              <Code2 className="h-[18px] w-[18px] text-primary-700 dark:text-primary-500" />
              <span className="text-[15px] font-semibold tracking-snug text-graphite dark:text-chalk">
                Emanuel
              </span>
            </button>

            {/* Escritorio */}
            <div className="hidden items-center gap-0.5 md:flex">
              {menuItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`pressable focus-ring relative rounded-full px-3.5 py-2 text-[14px] font-medium tracking-snug transition-colors duration-150 ${
                      isActive
                        ? 'text-graphite dark:text-chalk'
                        : 'text-graphite/[0.55] hover:text-graphite dark:text-chalk/[0.55] dark:hover:text-chalk'
                    }`}
                  >
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navActive"
                        className="absolute inset-0 rounded-full bg-black/[0.06] dark:bg-white/[0.10]"
                        transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="control pressable focus-ring flex h-11 w-11 items-center justify-center rounded-full text-graphite dark:text-chalk md:hidden"
                aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Móvil: entra y sale por el mismo camino. */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
                className="overflow-hidden border-t border-black/[0.06] dark:border-white/[0.08] md:hidden"
              >
                <div className="flex flex-col gap-1 px-3 py-3">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`pressable focus-ring flex h-12 w-full items-center gap-3 rounded-panel px-4 text-[15px] font-medium tracking-snug ${
                          isActive
                            ? 'bg-primary-700/[0.10] text-primary-700 dark:bg-primary-500/[0.16] dark:text-primary-300'
                            : 'text-graphite/[0.64] hover:bg-black/[0.04] dark:text-chalk/[0.60] dark:hover:bg-white/[0.05]'
                        }`}
                      >
                        <Icon className="h-[18px] w-[18px]" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
}
