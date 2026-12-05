import type { PageData } from '../data/types'
/** JSON-LD per doc section 5: Service (areaServed), BreadcrumbList, Organization. No review/FAQ markup, no LocalBusiness until address confirmed. */
export function buildSchema(d: PageData) {
  const origin = new URL(d.meta.canonical).origin
  return [
    {
      '@context': 'https://schema.org', '@type': 'Service',
      name: `${d.service.name} in ${d.service.city}`, serviceType: d.service.name,
      description: d.meta.description, url: d.meta.canonical,
      areaServed: { '@type': 'City', name: d.service.city },
      provider: { '@type': 'Organization', name: 'Bixeltek', url: origin },
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: d.breadcrumb.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.label, item: origin + b.href })),
    },
    {
      '@context': 'https://schema.org', '@type': 'Organization', name: 'Bixeltek', url: origin,
      email: d.contact.email, telephone: d.contact.phoneDisplay,
    },
  ]
}
