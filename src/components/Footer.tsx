import { useReducedMotion } from 'framer-motion';
import { Code2, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const EMAIL = 'emanuelosorio0428@gmail.com';

const socialLinks = [
  { icon: Github, href: 'https://github.com/Emanuel0428', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/emanuel-l-835315174/', label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${EMAIL}`, label: 'Email' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const reduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative border-t border-black/[0.08] dark:border-white/[0.07]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <Code2 className="h-[18px] w-[18px] text-primary-700 dark:text-primary-500" />
            <span className="text-[15px] font-semibold tracking-snug text-graphite dark:text-chalk">
              Emanuel Londoño
            </span>
            <span className="text-[15px] text-graphite/[0.5] dark:text-chalk/[0.45]">
              Desarrollador Full Stack
            </span>
          </div>

          <div className="flex items-center gap-1">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="pressable focus-ring flex h-11 w-11 items-center justify-center rounded-full text-graphite/[0.55] transition-colors duration-150 hover:bg-black/[0.04] hover:text-graphite dark:text-chalk/[0.5] dark:hover:bg-white/[0.06] dark:hover:text-chalk"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              );
            })}

            <button
              onClick={scrollToTop}
              aria-label="Volver arriba"
              className="control pressable focus-ring ml-2 flex h-11 w-11 items-center justify-center rounded-full text-graphite dark:text-chalk"
            >
              <ArrowUp className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-6 dark:border-white/[0.06]">
          <span className="font-mono text-[12.5px] text-graphite/[0.45] dark:text-chalk/[0.42]">
            © {currentYear} Emanuel Londoño
          </span>
          <span className="font-mono text-[12.5px] text-graphite/[0.45] dark:text-chalk/[0.42]">
            Medellín, Colombia
          </span>
        </div>
      </div>
    </footer>
  );
}
