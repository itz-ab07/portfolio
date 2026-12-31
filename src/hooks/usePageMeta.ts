import { useEffect } from 'react'

export interface PageMetaOptions {
  /** Open Graph type, e.g. "website" or "article". Defaults to "website". */
  type?: 'website' | 'article'
  /** Optional relative path (e.g. "/projects"). Defaults to window.location.pathname. */
  path?: string
  /** Optional OG/Twitter image path or absolute URL. Defaults to "/og-image.png". */
  image?: string
  /** Optional robots directive. Defaults to "index, follow". */
  robots?: string
}

const DEFAULT_OG_IMAGE = '/og-image.png'

function getConfiguredSiteUrl(): string | null {
  const raw = import.meta.env.VITE_SITE_URL?.trim()
  if (!raw) return null
  try {
    const parsed = new URL(raw)
    if (
      (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') ||
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1'
    ) {
      return null
    }
    return parsed.origin
  } catch {
    return null
  }
}

function upsertMeta(
  attr: 'name' | 'property',
  key: string,
  content: string
) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.content = content
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = href
}

function removeHeadTag(selector: string) {
  document.querySelector(selector)?.remove()
}

/**
 * Updates document.title, description, Open Graph, Twitter Card, robots, and
 * (when VITE_SITE_URL is configured to a real public origin) canonical/og:url
 * tags in place without creating duplicates.
 */
export function usePageMeta(
  title: string,
  description?: string,
  options: PageMetaOptions = {}
) {
  const {
    type = 'website',
    path,
    image = DEFAULT_OG_IMAGE,
    robots = 'index, follow',
  } = options

  useEffect(() => {
    document.title = title

    const siteUrl = getConfiguredSiteUrl()
    const resolvedPath = path ?? window.location.pathname
    const absoluteImage = image.startsWith('http')
      ? image
      : siteUrl
        ? `${siteUrl}${image.startsWith('/') ? image : `/${image}`}`
        : image

    upsertMeta('name', 'robots', robots)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:image', absoluteImage)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:image', absoluteImage)

    if (description) {
      upsertMeta('name', 'description', description)
      upsertMeta('property', 'og:description', description)
      upsertMeta('name', 'twitter:description', description)
    }

    const isNoIndex = robots.toLowerCase().includes('noindex')
    if (siteUrl && !isNoIndex) {
      const normalizedPath = resolvedPath.startsWith('/')
        ? resolvedPath
        : `/${resolvedPath}`
      const canonicalUrl = `${siteUrl}${normalizedPath}`
      upsertCanonical(canonicalUrl)
      upsertMeta('property', 'og:url', canonicalUrl)
    } else if (isNoIndex) {
      removeHeadTag('link[rel="canonical"]')
      removeHeadTag('meta[property="og:url"]')
    }
  }, [title, description, type, path, image, robots])
}

export default usePageMeta
