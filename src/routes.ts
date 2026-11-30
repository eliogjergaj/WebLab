/** Central route map — keeps every internal link consistent. */
export const routes = {
  home: '/',
  services: '/services',
  service: (slug: string) => `/services/${slug}`,
  about: '/about',
  contact: '/contact',
  contactFor: (service: string) => `/contact?service=${encodeURIComponent(service)}`,
  privacy: '/privacy',
  terms: '/terms',
} as const
