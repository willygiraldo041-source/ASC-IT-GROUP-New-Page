import type { Metadata } from 'next'
import { generateMetadata as genMetadata } from '@/lib/seo/metadata'
import { SITE_URL } from '@/lib/seo/config'
import { LegalNoticeClient } from './LegalNoticeClient'

export const metadata: Metadata = genMetadata({
  title: 'Aviso Legal | ASC IT GROUP',
  description:
    'Aviso Legal de ASC IT GROUP conforme a la Ley 34/2002 (LSSI-CE): datos identificativos del titular, domicilio social en Valladolid (España) y datos de contacto.',
  canonical: `${SITE_URL}/legal-notice`,
})

export default function LegalNoticePage() {
  return <LegalNoticeClient />
}
