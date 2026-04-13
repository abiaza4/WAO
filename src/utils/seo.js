import SEO from '../data/seoConfig';

export const generateMetaTags = (pageTitle, pageDescription, pagePath) => {
  const fullTitle = pageTitle ? `${pageTitle} | ${SEO.title}` : SEO.title;
  const fullDescription = pageDescription || SEO.description;
  const canonicalUrl = `${SEO.siteUrl}${pagePath}`;

  return {
    title: fullTitle,
    description: fullDescription,
    canonical: canonicalUrl,
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url: canonicalUrl,
      siteName: SEO.title,
      locale: 'en_US',
      type: 'website',
      image: SEO.ogImage
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: fullDescription,
      image: SEO.ogImage,
      handle: SEO.twitterHandle
    }
  };
};

export const getJsonLd = (type, data) => {
  const schemas = {
    organization: {
      '@context': 'https://schema.org',
      '@type': 'NGO',
      name: 'Women Advancement Organization',
      description: SEO.description,
      url: SEO.siteUrl,
      logo: SEO.ogImage,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Juba',
        addressCountry: 'South Sudan'
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+211925188395',
        contactType: 'customer service',
        email: 'info@womenadvancement.org'
      }
    },
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: data
    }
  };

  return schemas[type] || null;
};