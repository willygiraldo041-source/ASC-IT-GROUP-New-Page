'use client'

import Link from 'next/link'
import { ArrowLeft, Scale, Building2, FileText } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { useLanguage } from '@/contexts/LanguageContext'

export function LegalNoticeClient() {
  const { t } = useLanguage()

  const identification = [
    { label: t('legalNotice.companyName'), value: '[PENDIENTE: Razón social]' },
    { label: t('legalNotice.taxId'), value: '[PENDIENTE: NIF/CIF]' },
    {
      label: t('legalNotice.address'),
      value: 'Calle de Peña Ubiña 1, 47013 Valladolid, España',
    },
    {
      label: t('legalNotice.email'),
      value: 'sac@ascitgroup.com',
      href: 'mailto:sac@ascitgroup.com',
    },
    {
      label: t('legalNotice.phone'),
      value: '+34 746 06 31 31',
      href: 'tel:+34746063131',
    },
    { label: t('legalNotice.registry'), value: '[PENDIENTE: Registro Mercantil]' },
  ]

  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 pt-32 pb-20">
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(white,transparent_85%)] pointer-events-none" />

        <Container>
          <div className="relative z-10 mx-auto max-w-4xl">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary/80"
            >
              <ArrowLeft className="h-4 w-4" />
              {t('legalNotice.backHome')}
            </Link>

            <div className="mb-12 text-center">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <Scale className="h-8 w-8 text-primary" />
              </div>
              <h1 className="mb-4 text-4xl font-bold md:text-5xl">
                {t('legalNotice.title')}
              </h1>
              <p className="text-lg text-foreground/70">
                {t('legalNotice.lastUpdated')}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="mx-auto max-w-4xl">
            {/* Introducción */}
            <div className="mb-12 rounded-xl border border-primary/10 bg-primary/5 p-6">
              <p className="mb-0 text-foreground/80">{t('legalNotice.intro')}</p>
            </div>

            {/* Datos identificativos */}
            <div className="mb-10">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <h2 className="mb-0 text-2xl font-bold">
                  {t('legalNotice.identificationTitle')}
                </h2>
              </div>

              <dl className="divide-y divide-white/5 rounded-xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent">
                {identification.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:gap-6"
                  >
                    <dt className="text-sm font-semibold text-primary sm:w-48 sm:shrink-0">
                      {item.label}
                    </dt>
                    <dd className="mb-0 text-foreground/80">
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-primary transition-colors hover:text-primary/80"
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Objeto */}
            <div className="mb-10">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <h2 className="mb-0 text-2xl font-bold">
                  {t('legalNotice.objectTitle')}
                </h2>
              </div>
              <p className="pl-13 text-foreground/80">{t('legalNotice.objectText')}</p>
            </div>

            {/* Contacto */}
            <div className="mt-12 rounded-xl border border-primary/20 bg-gradient-to-br from-primary/10 to-blue-500/5 p-6">
              <h2 className="mb-4 text-2xl font-bold">
                {t('legalNotice.contactTitle')}
              </h2>
              <p className="mb-2">{t('legalNotice.contactText')}</p>
              <a
                href="mailto:sac@ascitgroup.com"
                className="text-primary transition-colors hover:text-primary/80"
              >
                sac@ascitgroup.com
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
