import type { Metadata } from 'next'
import { BlogPageClient } from '@/components/blog/BlogPageClient'
import { generateMetadata as genMetadata } from '@/lib/seo/metadata'
import { SITE_URL, DEFAULT_OG_IMAGE, SITE_NAME } from '@/lib/seo/config'

export const metadata: Metadata = genMetadata({
  title: 'Blog de Ciberseguridad | ASC IT GROUP',
  description:
    'Artículos, guías y noticias sobre ciberseguridad para empresas colombianas y latinoamericanas. Pentesting, Red Team, Cloud Security, DevSecOps y más del equipo de ASC IT GROUP.',
  keywords: [
    'blog ciberseguridad Colombia',
    'artículos pentesting Colombia',
    'guías seguridad informática',
    'noticias ciberseguridad Colombia',
    'red team blog',
    'cloud security artículos',
    'DevSecOps Colombia blog',
  ],
  canonical: `${SITE_URL}/blog`,
  languages: {
    'es': `${SITE_URL}/blog`,
    'en': `${SITE_URL}/en/blog`,
    'x-default': `${SITE_URL}/blog`,
  },
  openGraph: {
    type: 'website',
    title: 'Blog de Ciberseguridad | ASC IT GROUP',
    description:
      'Artículos y guías sobre ciberseguridad para empresas en Colombia y Latinoamérica.',
    url: `${SITE_URL}/blog`,
    siteName: SITE_NAME,
    images: [{ url: DEFAULT_OG_IMAGE, width: 800, height: 600, alt: 'Blog ASC IT GROUP', type: 'image/png' }],
  },
})

export default function BlogPage() {
  return <BlogPageClient />
}
