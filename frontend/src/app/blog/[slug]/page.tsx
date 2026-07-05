import type { Metadata } from 'next'
import { client } from '@/sanity/client'
import { POST_METADATA_QUERY } from '@/lib/sanity/queries'
import { BlogPostClient } from '@/components/blog/BlogPostClient'
import { getOgImageUrl } from '@/lib/sanity/image'
import { SITE_URL, SITE_NAME } from '@/lib/seo/config'

export const dynamicParams = false

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = await client.fetch<Array<{ slug: string }>>(
    `*[_type == "blogPost" && defined(slug.current)]{ "slug": slug.current }`
  )
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params

  try {
    const post = await client.fetch<{
      title: string
      excerpt: string
      publishedAt: string
      language: string
      seo?: { metaTitle?: string; metaDescription?: string; ogImage?: { asset: { _id: string; url: string } } }
      mainImage?: { asset: { _id: string; url: string } }
    }>(POST_METADATA_QUERY, { slug })

    if (!post) return { title: 'Post no encontrado | ASC IT GROUP' }

    const ogImageAsset = post.seo?.ogImage?.asset ?? post.mainImage?.asset
    const ogImage = ogImageAsset ? getOgImageUrl(ogImageAsset) : undefined
    const canonicalUrl = `${SITE_URL}/blog/${slug}`

    return {
      title: post.seo?.metaTitle || `${post.title} | Blog ASC IT GROUP`,
      description: post.seo?.metaDescription || post.excerpt,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: post.seo?.metaTitle || post.title,
        description: post.seo?.metaDescription || post.excerpt,
        url: canonicalUrl,
        siteName: SITE_NAME,
        type: 'article',
        publishedTime: post.publishedAt,
        locale: post.language === 'en' ? 'en_US' : 'es_CO',
        images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined,
      },
      twitter: {
        card: 'summary_large_image',
        title: post.seo?.metaTitle || post.title,
        description: post.seo?.metaDescription || post.excerpt,
        images: ogImage ? [ogImage] : undefined,
      },
    }
  } catch {
    return { title: 'Blog | ASC IT GROUP' }
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  return <BlogPostClient slug={slug} />
}
