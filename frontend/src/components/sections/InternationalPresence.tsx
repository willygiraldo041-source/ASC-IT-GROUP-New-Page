'use client'

import { MapPin, Phone, Mail, Calendar } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Flag } from '@/components/ui/Flag'
import { useLanguage } from '@/contexts/LanguageContext'
import { OFFICES } from '@/lib/offices'

/**
 * Sección "Presencia internacional" para la página "Nosotros".
 * Es un componente cliente para poder usar el sistema i18n (useLanguage),
 * ya que la página /about es un server component con texto hardcodeado.
 */
export function InternationalPresence() {
  const { t } = useLanguage()

  return (
    <section className="pb-20 pt-8">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            {t('offices.presence.title')}
          </h2>
          <p className="mb-12 text-lg text-foreground/80">
            {t('offices.presence.description')}
          </p>
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
          {OFFICES.map((office) => (
            <div
              key={office.key}
              className="rounded-2xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="mb-4 flex items-center gap-3">
                <Flag country={office.countryCode} className="h-8 w-12" />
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
                href="/#contact"
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-all duration-300 hover:bg-primary/20"
              >
                <Calendar className="h-4 w-4" />
                {t('offices.directions')}
              </a>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
