import { AREAS, BUSINESS, COPY, SERVICES, type Locale } from '../data/site';

function escapeAttr(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replaceAll('</script', '<\\/script');
}

/**
 * Generates Schema.org structured data strictly complying with instructions:
 * - LocalBusiness (type Plumber, additionalType CleaningService)
 * - NO address, NO geo, NO aggregateRating, NO Review markup
 * - FAQPage schema per language
 */
export function buildJsonLd(locale: Locale, baseUrl: string) {
  const copy = COPY[locale];
  const canonicalUrl = locale === 'ur' ? `${baseUrl}/ur/` : `${baseUrl}/`;

  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'Plumber',
    additionalType: 'https://schema.org/CleaningService',
    name: BUSINESS.nameEn,
    alternateName: BUSINESS.nameUr,
    url: canonicalUrl,
    telephone: '+923374666783',
    logo: `${baseUrl}${BUSINESS.logoUrl}`,
    image: `${baseUrl}${BUSINESS.heroDesktopImg}`,
    sameAs: [BUSINESS.facebookUrl],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Lahore' },
      ...AREAS.map((area) => ({
        '@type': 'Place',
        name: locale === 'ur' ? `${area.ur}, لاہور` : `${area.en}, Lahore`,
      })),
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: locale === 'ur' ? 'خدمات' : 'Services',
      itemListElement: SERVICES.map((svc) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: locale === 'ur' ? svc.labelUr : svc.labelEn,
        },
      })),
    },
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return { localBusiness, faqPage };
}

export function buildHeadTags(locale: Locale, baseUrl: string): string {
  const copy = COPY[locale];
  const enUrl = `${baseUrl}/`;
  const urUrl = `${baseUrl}/ur/`;
  const canonical = locale === 'ur' ? urUrl : enUrl;
  const ogImage = `${baseUrl}${BUSINESS.heroDesktopImg}`;
  const { localBusiness, faqPage } = buildJsonLd(locale, baseUrl);

  return [
    `<title>${escapeAttr(copy.metaTitle)}</title>`,
    `<meta name="description" content="${escapeAttr(copy.metaDescription)}" />`,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
    `<link rel="alternate" hreflang="en-PK" href="${escapeAttr(enUrl)}" />`,
    `<link rel="alternate" hreflang="ur-PK" href="${escapeAttr(urUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(enUrl)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeAttr(copy.brand)}" />`,
    `<meta property="og:locale" content="${locale === 'ur' ? 'ur_PK' : 'en_PK'}" />`,
    `<meta property="og:locale:alternate" content="${locale === 'ur' ? 'en_PK' : 'ur_PK'}" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta property="og:title" content="${escapeAttr(copy.metaTitle)}" />`,
    `<meta property="og:description" content="${escapeAttr(copy.metaDescription)}" />`,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(copy.metaTitle)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(copy.metaDescription)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`,
    `<script type="application/ld+json">${escapeJsonLd(localBusiness)}</script>`,
    `<script type="application/ld+json">${escapeJsonLd(faqPage)}</script>`,
  ].join('\n    ');
}

export function buildSitemapXml(baseUrl: string): string {
  const enUrl = `${baseUrl}/`;
  const urUrl = `${baseUrl}/ur/`;
  const today = new Date().toISOString().slice(0, 10);

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${enUrl}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en-PK" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="ur-PK" href="${urUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${urUrl}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en-PK" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="ur-PK" href="${urUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>`;
}

export function buildRobotsTxt(baseUrl: string): string {
  return `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
}
