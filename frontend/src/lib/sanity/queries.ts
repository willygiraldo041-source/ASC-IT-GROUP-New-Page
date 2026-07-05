import {groq} from 'next-sanity'

// Filtro de idioma tolerante a documentos sin campo language (los trata como 'es')
const langFilter = `(language == $language || (!defined(language) && $language == "es"))`

// Get all blog posts with pagination (filtered by language)
export const POSTS_QUERY = groq`*[_type == "blogPost" && ${langFilter}] | order(publishedAt desc) {
  _id,
  title,
  slug,
  excerpt,
  mainImage {
    asset->{
      _id,
      url
    },
    alt
  },
  publishedAt,
  language,
  author->{
    name,
    slug,
    image {
      asset->{
        _id,
        url
      }
    }
  },
  categories[]->{
    _id,
    title,
    slug
  },
  featured
}`

// Get a single post by slug (filtered by language)
export const POST_BY_SLUG_QUERY = groq`*[_type == "blogPost" && slug.current == $slug && ${langFilter}][0] {
  _id,
  title,
  slug,
  excerpt,
  mainImage {
    asset->{
      _id,
      url
    },
    alt
  },
  content,
  publishedAt,
  language,
  author->{
    name,
    slug,
    image {
      asset->{
        _id,
        url
      }
    },
    bio
  },
  categories[]->{
    _id,
    title,
    slug,
    description
  },
  tags,
  featured,
  seo {
    metaTitle,
    metaDescription,
    ogImage {
      asset->{
        _id,
        url
      }
    }
  }
}`

// Get post metadata by slug (no language filter — used only for generateMetadata)
export const POST_METADATA_QUERY = groq`*[_type == "blogPost" && slug.current == $slug][0] {
  title,
  excerpt,
  publishedAt,
  language,
  seo {
    metaTitle,
    metaDescription,
    ogImage {
      asset->{ _id, url }
    }
  },
  mainImage {
    asset->{ _id, url }
  }
}`

// Get all categories
export const CATEGORIES_QUERY = groq`*[_type == "category"] | order(title asc) {
  _id,
  title,
  slug,
  description
}`

// Get posts by category (filtered by language)
export const POSTS_BY_CATEGORY_QUERY = groq`*[_type == "blogPost" && $categorySlug in categories[]->slug.current && ${langFilter}] | order(publishedAt desc) {
  _id,
  title,
  slug,
  excerpt,
  mainImage {
    asset->{
      _id,
      url
    },
    alt
  },
  publishedAt,
  author->{
    name,
    slug,
    image {
      asset->{
        _id,
        url
      }
    }
  },
  categories[]->{
    _id,
    title,
    slug
  }
}`

// Get featured posts (filtered by language)
export const FEATURED_POSTS_QUERY = groq`*[_type == "blogPost" && featured == true && ${langFilter}] | order(publishedAt desc) [0...3] {
  _id,
  title,
  slug,
  excerpt,
  mainImage {
    asset->{
      _id,
      url
    },
    alt
  },
  publishedAt,
  author->{
    name,
    slug
  },
  categories[]->{
    _id,
    title,
    slug
  }
}`

// Get all authors
export const AUTHORS_QUERY = groq`*[_type == "author"] | order(name asc) {
  _id,
  name,
  slug,
  image {
    asset->{
      _id,
      url
    }
  },
  bio
}`

// Get related posts (same categories, excluding current post, filtered by language)
export const RELATED_POSTS_QUERY = groq`*[_type == "blogPost" && _id != $postId && count((categories[]->slug.current)[@ in $categories]) > 0 && ${langFilter}] | order(publishedAt desc) [0...3] {
  _id,
  title,
  slug,
  excerpt,
  mainImage {
    asset->{
      _id,
      url
    },
    alt
  },
  publishedAt,
  categories[]->{
    _id,
    title,
    slug
  }
}`
