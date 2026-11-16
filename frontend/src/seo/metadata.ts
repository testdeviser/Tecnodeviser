import { serviceTabs } from '../data/services.data'
import { caseStudies } from '../data/caseStudies.data'
import { jobOpenings } from '../data/careers.data'
import { courses } from '../data/schoolCourses.data'
import { technologies } from '../data/technologies.data'

export type RobotsDirective = `${'index' | 'noindex'},${'follow' | 'nofollow'}`

export interface SeoOverrides {
  title?: string
  description?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  robots?: RobotsDirective
}

export interface PageMetadata {
  title: string
  description: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  canonical: string
  type: 'website' | 'article'
  robots: RobotsDirective
}

// Set VITE_SITE_URL at build time for a different production domain.
export const siteUrl = new URL(import.meta.env.VITE_SITE_URL || 'https://technodeviser.com').origin

// Add an entry here to override any generated field for any public page.
// Images can be public paths or imported assets; they become absolute URLs.
export const seoOverrides: Record<string, SeoOverrides> = {
  '/services/website-design-development': {
    title: 'Website Design & Development Services | Techno Deviser',
    description: 'Custom website design and development, eCommerce stores, and web applications built for performance and business growth.',
    ogTitle: 'Website Design & Development Services',
    ogDescription: 'Explore website design and development solutions from Techno Deviser.',
    ogImage: '/images/ser-1.png',
  },
}

const fixedPages: Record<string, [string, string]> = {
  '/': ['Web Development, Design & Digital Marketing', 'Techno Deviser builds websites, digital products, and AI-powered marketing solutions that help businesses grow.'],
  '/about-us': ['About Us', 'Meet Techno Deviser and learn about our team, values, and approach to building digital experiences.'],
  '/case-studies': ['Case Studies', 'Explore Techno Deviser projects across website development, eCommerce, design, and digital marketing.'],
  '/our-services': ['Our Services', 'Explore website development, UI/UX design, SEO, digital marketing, hosting, and business consulting services.'],
  '/products': ['Our Products', 'Explore digital products and business solutions from Techno Deviser.'],
  '/buysell': ['Buy & Sell Marketplace Solutions', 'Build a classified marketplace with buyer and seller experiences, management tools, and scalable features.'],
  '/contact-us': ['Contact Us', 'Contact Techno Deviser to discuss website development, design, digital marketing, or your next digital project.'],
  '/careers': ['Careers', 'Explore current career opportunities at Techno Deviser in development, design, and digital marketing.'],
  '/techno-school': ['Techno School Training Courses', 'Explore practical training courses in web development, design, SEO, PPC, testing, and AI tools at Techno School.'],
  '/blog-details': ['How AI Search Is Changing Real Estate Lead Generation in Chandigarh', 'Learn how AI search is changing property discovery and real estate lead generation in Chandigarh.'],
  '/seo-packages': ['SEO Packages', 'Explore Techno Deviser SEO packages and search optimization services for your business.'],
  '/terms-and-conditions': ['Terms and Conditions', 'Read the terms and conditions for using Techno Deviser services and this website.'],
  '/refund-policy': ['Refund Policy', 'Read the Techno Deviser refund policy and conditions for service payments.'],
  '/privacy-policy': ['Privacy Policy', 'Learn how Techno Deviser collects, uses, and protects information shared through this website.'],
  '/complete-seo': ['Complete SEO Training Course', 'Learn search engine optimization through practical training at Techno School.'],
  '/ppc-executive': ['PPC Executive Careers', 'Explore the PPC Executive opportunity at Techno Deviser.'],
  '/testimonial': ['Client Testimonials', 'Read client feedback about Techno Deviser website development, design, and digital marketing services.'],
  '/technologies': ['Development Technologies', 'Explore the technologies Techno Deviser uses to build websites, applications, and eCommerce solutions.'],
  '/shopify': ['Shopify Store Design, Migration & Optimization', 'Build, migrate, and optimize your Shopify store with Techno Deviser development and integration services.'],
  '/blog-new': ['Blog & Insights', 'Explore Techno Deviser insights on website development, AI, digital marketing, and business growth.'],
}

export const publicPaths = [
  ...Object.keys(fixedPages),
  ...serviceTabs.map(({ slug }) => `/services/${slug}`),
  ...caseStudies.map(({ id }) => `/case-studies/${id}`),
  ...jobOpenings.map(({ slug }) => `/careers/${slug}`),
  ...courses.map(({ slug }) => `/techno-school/${slug}`),
  ...technologies.map(({ slug }) => `/${slug}`),
  ...technologies.map(({ slug }) => `/technology/${slug}`),
]

// These routes remain available but consolidate indexing on the preferred URL.
export const routeAliases: Record<string, string> = {
  '/ppc-executive': '/careers/ppc-executive',
  '/complete-seo': '/techno-school/complete-seo',
  ...Object.fromEntries(technologies.map(({ slug }) => [`/technology/${slug}`, `/${slug}`])),
}

export function normalizePath(pathname: string) {
  return pathname.replace(/\/+$/, '') || '/'
}

export function isCareerDetailPath(pathname: string) {
  const path = normalizePath(pathname)
  return /^\/careers\/[^/]+$/.test(path) || path === '/ppc-executive'
}

export function getMetadata(pathname: string): PageMetadata {
  const path = normalizePath(pathname)
  const canonicalPath = routeAliases[path] || path
  let page = fixedPages[canonicalPath] || fixedPages[path]
  let image = '/images/Services-img.png'
  let type: PageMetadata['type'] = 'website'

  const service = serviceTabs.find(({ slug }) => canonicalPath === `/services/${slug}`)
  const study = caseStudies.find(({ id }) => canonicalPath === `/case-studies/${id}`)
  const job = jobOpenings.find(({ slug }) => canonicalPath === `/careers/${slug}`)
  const course = courses.find(({ slug }) => canonicalPath === `/techno-school/${slug}`)
  const technology = technologies.find(({ slug }) => canonicalPath === `/${slug}`)

  if (service) {
    page = [service.heading, service.heroDescription]
    image = service.homeCard.image
  } else if (study) {
    page = [study.metaTitle || study.title, study.metaDescription || study.description]
    image = study.image
    type = 'article'
  } else if (job) {
    page = [`${job.title} Careers`, job.shortDescription]
  } else if (isCareerDetailPath(canonicalPath)) {
    // WordPress job slugs need not exist in the original build-time job array.
    const slug = canonicalPath.split('/').pop() || 'job'
    const label = slug.replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
    page = [`${label} Careers`, 'Explore this job opportunity at Techno Deviser.']
  } else if (course) {
    page = [course.title, course.description]
  } else if (technology) {
    page = [`${technology.name} Development Services`, technology.heroDescription]
  }
  if (path === '/blog-details') {
    type = 'article'
    image = '/images/blog_feature-img.png'
  }

  const override = { ...seoOverrides[canonicalPath], ...seoOverrides[path] }
  const heading = page?.[0] || 'Page Not Found'
  const title = override.title || (heading.includes('| Techno Deviser') ? heading : `${heading} | Techno Deviser`)
  const description = override.description || page?.[1] || 'The page you requested could not be found.'
  return {
    title,
    description,
    ogTitle: override.ogTitle || title,
    ogDescription: override.ogDescription || description,
    ogImage: new URL(override.ogImage || image, siteUrl).href,
    canonical: new URL(canonicalPath, siteUrl).href,
    type,
    robots: page ? (override.robots ?? 'index,follow') : 'noindex,follow',
  }
}

export function getCareerMetadata(
  pathname: string,
  job: { title: string; shortDescription: string } | undefined,
  state: 'loading' | 'ready' | 'missing' | 'error',
): PageMetadata {
  const base = getMetadata(pathname)
  const path = normalizePath(pathname)
  const canonicalPath = routeAliases[path] || path
  const override = { ...seoOverrides[canonicalPath], ...seoOverrides[path] }
  if (state === 'ready' && job) {
    const title = override.title || `${job.title} Careers | Techno Deviser`
    const description = override.description || job.shortDescription || `Explore the ${job.title} opportunity at Techno Deviser.`
    return { ...base, title, description, ogTitle: override.ogTitle || title, ogDescription: override.ogDescription || description, robots: override.robots || 'index,follow' }
  }
  if (state === 'missing' || state === 'error') {
    const title = state === 'missing' ? 'Job Opening Not Found | Techno Deviser' : 'Job Opening Unavailable | Techno Deviser'
    const description = state === 'missing' ? 'This job opening is unavailable or has been filled.' : 'We could not load this job opening. Please try again.'
    return { ...base, title, description, ogTitle: title, ogDescription: description, robots: 'noindex,follow' }
  }
  return base
}

export function getMetaTags(metadata: PageMetadata) {
  return [
    { name: 'description', content: metadata.description },
    { name: 'robots', content: metadata.robots },
    { property: 'og:site_name', content: 'Techno Deviser' },
    { property: 'og:type', content: metadata.type },
    { property: 'og:title', content: metadata.ogTitle },
    { property: 'og:description', content: metadata.ogDescription },
    { property: 'og:image', content: metadata.ogImage },
    { property: 'og:url', content: metadata.canonical },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: metadata.ogTitle },
    { name: 'twitter:description', content: metadata.ogDescription },
    { name: 'twitter:image', content: metadata.ogImage },
  ]
}

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!)
}

export function renderMetadata(metadata: PageMetadata) {
  return [
    `<title>${escapeHtml(metadata.title)}</title>`,
    `<link rel="canonical" href="${escapeHtml(metadata.canonical)}" data-seo />`,
    ...getMetaTags(metadata).map((tag) => `<meta ${'name' in tag ? `name="${tag.name}"` : `property="${tag.property}"`} content="${escapeHtml(tag.content)}" data-seo />`),
  ].join('\n    ')
}
