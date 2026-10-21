import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getMetadata, getMetaTags } from './metadata'

export default function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const metadata = getMetadata(pathname)
    document.title = metadata.title
    for (const tag of getMetaTags(metadata)) {
      const attribute = 'name' in tag ? 'name' : 'property'
      const value = 'name' in tag ? tag.name! : tag.property!
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${value}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, value)
        element.setAttribute('data-seo', '')
        document.head.append(element)
      }
      element.content = tag.content
    }
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }
    canonical.href = metadata.canonical
  }, [pathname])
  return null
}
