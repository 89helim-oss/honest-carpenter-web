// 검색엔진과 AI가 읽는 구조화 데이터(Schema.org JSON-LD)
import SITE from '@/site.config';
import { abs } from '@/lib/utils';
import { SERVICES, EXTRA_WORKS } from '@/lib/content';

const BUSINESS_ID = abs('/#business');
const SITE_ID = abs('/#website');

export function siteGraph() {
  const business = {
    '@type': 'GeneralContractor',
    '@id': BUSINESS_ID,
    name: SITE.name,
    alternateName: [SITE.nameEn, ...SITE.alternateNames],
    url: abs('/'),
    description: SITE.description,
    slogan: SITE.tagline,
    telephone: SITE.phoneIntl,
    image: abs('/og-default.png'),
    logo: abs('/icon.png'),
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
    knowsAbout: ['반셀프 인테리어', '목공', '합판 인테리어', '다찌 제작', '방음 시공', '상업공간 인테리어', '주거공간 인테리어'],
    sameAs: [SITE.sns.instagram, SITE.sns.blog, SITE.sns.youtube],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phoneIntl,
      contactType: 'customer service',
      availableLanguage: 'Korean',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: '시공 분야',
      itemListElement: [
        ...SERVICES.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.name, url: abs(`/services/${s.slug}/`) },
        })),
        ...EXTRA_WORKS.map((e) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: e.name, description: e.text },
        })),
      ],
    },
  };
  if (SITE.address) {
    business.address = {
      '@type': 'PostalAddress',
      addressCountry: 'KR',
      postalCode: SITE.address.postalCode,
      addressRegion: SITE.address.region,
      addressLocality: SITE.address.locality,
      streetAddress: SITE.address.street,
    };
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      { '@type': 'WebSite', '@id': SITE_ID, url: abs('/'), name: SITE.name, inLanguage: 'ko-KR', publisher: { '@id': BUSINESS_ID } },
    ],
  };
}

export function breadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqPage(list) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: list.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function serviceSchema(s) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.metaDescription,
    url: abs(`/services/${s.slug}/`),
    serviceType: s.name,
    provider: { '@id': BUSINESS_ID },
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
  };
}

export function projectSchema(p, imageUrls) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.summary,
    datePublished: p.date,
    dateModified: p.date,
    inLanguage: 'ko-KR',
    mainEntityOfPage: abs(`/works/${p.slug}/`),
    image: imageUrls,
    author: { '@id': BUSINESS_ID },
    publisher: { '@id': BUSINESS_ID },
    about: [p.space, ...p.scope].filter(Boolean),
    contentLocation: p.region ? { '@type': 'Place', name: p.region } : undefined,
  };
}
