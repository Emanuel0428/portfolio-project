import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Send, MapPin, Github, Check, AlertCircle } from 'lucide-react';

const EMAIL = 'emanuelosorio0428@gmail.com';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: EMAIL,
    hint: 'Respondo en menos de 24 horas',
    href: `mailto:${EMAIL}`,
  },
  {
    icon: MapPin,
    label: 'Ubicación',
    value: 'Medellín, Colombia',
    hint: 'Disponible para remoto e híbrido',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/Emanuel0428',
    hint: 'Abierto a proyectos y freelance',
    href: 'https://github.com/Emanuel0428',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const reduceMotion = useReducedMotion();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validación en línea, no al enviar a ciegas.
    const nextErrors = {
      name: formData.name ? '' : 'El nombre es requerido',
      email: /^\S+@\S+\.\S+$/.test(formData.email) ? '' : 'Correo inválido',
      message: formData.message ? '' : 'El mensaje es requerido',
    };
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.email || nextErrors.message) return;

    setStatus('sending');
    // TODO: conectar con EmailJS (@emailjs/browser ya está instalado). Hoy simula el envío.
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const rise = (delay: number) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0 },
    transition: { type: 'spring' as const, bounce: 0, duration: 0.7, delay },
  });

  const fieldClass =
    'w-full rounded-control border border-black/[0.10] bg-white/70 px-4 text-[15.5px] tracking-snug text-graphite transition duration-150 placeholder:text-graphite/[0.38] focus:border-primary-700/[0.55] focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-700/[0.12] dark:border-white/[0.10] dark:bg-white/[0.06] dark:text-chalk dark:placeholder:text-chalk/[0.35] dark:focus:border-primary-500/[0.55] dark:focus:bg-white/[0.09] dark:focus:ring-primary-500/[0.16]';

  return (
    <section id="contacto" ref={ref} className="section-container relative">
      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div {...rise(0)} className="mb-12 flex max-w-xl flex-col gap-3">
          <span className="section-label">Contacto</span>
          <h2 className="section-title">Hablemos</h2>
          <p className="section-lead text-pretty">
            ¿Tienes una idea o un proyecto en mente? Respondo en menos de 24 horas.
          </p>
        </motion.div>

        <div className="grid items-start gap-5 lg:grid-cols-[0.85fr_1fr]">
          <div className="flex flex-col gap-3">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const content = (
                <>
                  <div className="flex h-11 w-11 items-center justify-center rounded-control border border-primary-700/[0.16] bg-primary-700/[0.10] dark:border-primary-500/[0.22] dark:bg-primary-500/[0.14]">
                    <Icon className="h-[19px] w-[19px] text-primary-700 dark:text-primary-400" />
                  </div>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-[12.5px] font-semibold uppercase tracking-label text-graphite/[0.5] dark:text-chalk/[0.5]">
                      {info.label}
                    </span>
                    <span className="truncate text-[16px] font-semibold tracking-snug text-graphite dark:text-chalk">
                      {info.value}
                    </span>
                    <span className="text-[13.5px] text-graphite/[0.56] dark:text-chalk/[0.52]">
                      {info.hint}
                    </span>
                  </div>
                </>
              );

              const className =
                'surface-soft liftable focus-ring grid grid-cols-[44px_minmax(0,1fr)] items-center gap-4 p-5 text-left';

              return (
                <motion.div key={info.label} {...rise(0.08 + index * 0.06)}>
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className={className}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className={className}>{content}</div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.form
            {...rise(0.2)}
            onSubmit={handleSubmit}
            noValidate
            className="surface flex flex-col gap-5 p-7 sm:p-8"
          >
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-[13px] font-semibold text-graphite/[0.72] dark:text-chalk/[0.72]"
              >
                Nombre
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="¿Cómo te llamas?"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={`${fieldClass} h-[50px]`}
              />
              {errors.name && (
                <p id="name-error" className="flex items-center gap-1.5 text-[13px] text-red-500">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-[13px] font-semibold text-graphite/[0.72] dark:text-chalk/[0.72]"
              >
                Correo
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@correo.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`${fieldClass} h-[50px]`}
              />
              {errors.email && (
                <p id="email-error" className="flex items-center gap-1.5 text-[13px] text-red-500">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.email}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-[13px] font-semibold text-graphite/[0.72] dark:text-chalk/[0.72]"
              >
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Cuéntame sobre tu proyecto"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`${fieldClass} resize-none py-3.5 leading-[1.55]`}
              />
              {errors.message && (
                <p id="message-error" className="flex items-center gap-1.5 text-[13px] text-red-500">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <span className="text-[13px] text-graphite/[0.5] dark:text-chalk/[0.5]">
                Tus datos solo se usan para responderte.
              </span>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="pressable focus-ring inline-flex h-[50px] items-center gap-2.5 rounded-full bg-primary-700 px-6 text-[15.5px] font-semibold tracking-snug text-white shadow-[0_10px_28px_rgba(126,34,206,0.30)] disabled:cursor-not-allowed disabled:opacity-70 dark:bg-primary-500 dark:shadow-[0_10px_28px_rgba(168,85,247,0.30)]"
              >
                {status === 'sending' ? (
                  <>
                    <span className="h-[17px] w-[17px] animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    <span>Enviando…</span>
                  </>
                ) : (
                  <>
                    <span>Enviar mensaje</span>
                    <Send className="h-[17px] w-[17px]" />
                  </>
                )}
              </button>
            </div>

            {/* Confirmación y error: estado visible, no un silencio. */}
            {status === 'success' && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="flex items-center gap-2 rounded-control bg-[#30d158]/12 px-4 py-3 text-[14px] font-medium text-[#1a7f37] dark:text-[#4ade80]"
              >
                <Check className="h-4 w-4" />
                Mensaje enviado correctamente.
              </motion.p>
            )}

            {status === 'error' && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="flex items-center gap-2 rounded-control bg-red-500/10 px-4 py-3 text-[14px] font-medium text-red-600 dark:text-red-400"
              >
                <AlertCircle className="h-4 w-4" />
                Algo salió mal. Inténtalo de nuevo.
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
