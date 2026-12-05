'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, Phone, MapPin, Send, Calendar } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Flag } from '@/components/ui/Flag'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import { contactFormSchema, type ContactFormData } from '@/lib/validations'
import { useLanguage } from '@/contexts/LanguageContext'
import { useAnalytics } from '@/hooks/useAnalytics'
import { OFFICES } from '@/lib/offices'
import toast from 'react-hot-toast'

export function Contact() {
  const { t } = useLanguage()
  const { trackFormSubmit, trackContactClick } = useAnalytics()
  const formRef = useRef<HTMLFormElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '100px',
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onBlur', // Validate only on blur, not on every keystroke
    reValidateMode: 'onBlur',
  })

  const onSubmit = async (data: ContactFormData) => {
    if (data.honeypot) return
    setIsSubmitting(true)
    
    // Lee la key desde el HTML (horneada en build time) para evitar
    // problemas con caché del bundle JS en móviles
    const accessKey = formRef.current
      ? String(new FormData(formRef.current).get('access_key') ?? '')
      : process.env.NEXT_PUBLIC_WEB3FORMS_KEY

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Nuevo contacto - ${data.service} | ASC IT GROUP`,
          from_name: data.name,
          email: data.email,
          company: data.company || 'No especificada',
          service: data.service,
          message: data.message,
        }),
      })
      const result = await response.json()

      if (result.success) {
        // Track successful form submission
        trackFormSubmit('contact_form', data.service)
        toast.success(t('contact.form.success'))
        reset()
      } else {
        console.error('❌ Error en respuesta:', result)
        toast.error(result.message || t('contact.form.error'))
      }
    } catch (error) {
      console.error('❌ Error al enviar:', error)
      toast.error(t('contact.form.error'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <Container>
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="initial"
          animate={inView ? 'animate' : 'initial'}
          className="text-center mb-16"
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary mb-4"
          >
            <Mail className="h-4 w-4" />
            <span>{t('common.contactUs')}</span>
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="text-4xl font-bold tracking-tight sm:text-5xl mb-4"
          >
            {t('contact.title')}
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="max-w-2xl mx-auto text-lg text-foreground/60"
          >
            {t('contact.subtitle')}
          </motion.p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Our Offices */}
          <motion.div
            ref={ref}
            variants={staggerContainer}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
            className="space-y-6"
          >
            <motion.h3 variants={fadeInUp} className="text-2xl font-bold">
              {t('offices.title')}
            </motion.h3>

            {OFFICES.map((office) => (
              <motion.div
                key={office.key}
                variants={fadeInUp}
                className="rounded-2xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="mb-4 flex items-center gap-3">
                  <Flag country={office.countryCode} className="h-7 w-10" />
                  <div>
                    <div className="text-lg font-semibold">
                      {t(`offices.${office.key}.city`)}
                    </div>
                    <div className="text-sm text-foreground/60">
                      {t(`offices.${office.key}.country`)}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3 text-foreground/70">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{office.address}</span>
                  </div>
                  <a
                    href={office.phoneHref}
                    className="flex items-center gap-3 text-foreground/70 transition-colors hover:text-primary"
                  >
                    <Phone className="h-5 w-5 shrink-0 text-primary" />
                    <span>{office.phone}</span>
                  </a>
                  {office.email && (
                    <a
                      href={`mailto:${office.email}`}
                      className="flex items-start gap-3 text-foreground/70 transition-colors hover:text-primary"
                    >
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span>
                        <span className="whitespace-nowrap">{office.email.split('@')[0]}@</span>
                        <wbr />
                        <span className="whitespace-nowrap">{office.email.split('@')[1]}</span>
                      </span>
                    </a>
                  )}
                </div>

                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-all duration-300 hover:bg-primary/20"
                >
                  <Calendar className="h-4 w-4" />
                  {t('offices.directions')}
                </a>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            ref={ref}
            variants={fadeInUp}
            initial="initial"
            animate={inView ? 'animate' : 'initial'}
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 rounded-2xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent p-8 backdrop-blur-sm"
            >
              <input
                type="hidden"
                name="access_key"
                value={process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? ''}
              />
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                >
                  {t('contact.form.name')} *
                </label>
                <input
                  {...register('name')}
                  type="text"
                  id="name"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder={t('contact.form.name')}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  {t('contact.form.email')} *
                </label>
                <input
                  {...register('email')}
                  type="email"
                  id="email"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder={t('contact.form.email')}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-sm font-medium"
                >
                  {t('contact.form.company')}
                </label>
                <input
                  {...register('company')}
                  type="text"
                  id="company"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder={t('contact.form.company')}
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-sm font-medium"
                >
                  Servicio de Interés *
                </label>
                <select
                  {...register('service')}
                  id="service"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="application-network-security">
                    Application and Network Security
                  </option>
                  <option value="cloud-penetration-testing">
                    Cloud Penetration Testing
                  </option>
                  <option value="advanced-attack-simulation">
                    Advanced Attack Simulation
                  </option>
                  <option value="intelligent-process-automation">
                    Intelligent Process Automation
                  </option>
                  <option value="devops-cloud-security">
                    DevOps & Cloud Security
                  </option>
                  <option value="security-audits">
                    Security Audits
                  </option>
                  <option value="other">Otro</option>
                </select>
                {errors.service && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.service.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  {t('contact.form.message')} *
                </label>
                <textarea
                  {...register('message')}
                  id="message"
                  rows={5}
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder={t('contact.form.message')}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Honeypot */}
              <input
                {...register('honeypot')}
                type="text"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <Button
                type="submit"
                size="lg"
                className="w-full"
                isLoading={isSubmitting}
              >
                {isSubmitting ? t('contact.form.sending') : t('contact.form.submit')}
                {!isSubmitting && <Send className="ml-2 h-5 w-5" />}
              </Button>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
