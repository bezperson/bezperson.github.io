import { about, helpWith, site } from "./site";

// Absolute URL for a path on the site; "/" is the bare origin with a trailing slash.
// Pages live in folders on GitHub Pages, so their addresses end in a slash: /contact/ (without it, a 301 first).
export const absoluteUrl = (path: string) => `${site.url}${path}`;

const ids = {
  website: absoluteUrl("/#website"),
  practice: absoluteUrl("/#practice"),
  person: absoluteUrl("/consultations/#rimma"),
};

// Who and what the site is about, the same on every page: the site, the practice, the psychologist.
const graphBase = [
  {
    "@type": "WebSite",
    "@id": ids.website,
    url: absoluteUrl("/"),
    name: site.name,
    description: site.description,
    inLanguage: "uk-UA",
    publisher: { "@id": ids.practice },
  },
  {
    "@type": "ProfessionalService",
    "@id": ids.practice,
    name: site.name,
    description: site.description,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon-512.png"),
    image: absoluteUrl("/og.png"),
    email: site.email,
    priceRange: "0-1500 UAH",
    areaServed: { "@type": "Country", name: "Україна" },
    availableLanguage: { "@type": "Language", name: "Українська", alternateName: "uk" },
    sameAs: [site.links.instagram, site.links.threads, site.links.telegram],
    founder: { "@id": ids.person },
  },
  {
    "@type": "Person",
    "@id": ids.person,
    name: site.psychologist,
    jobTitle: "Клінічний психолог",
    description: about.story[0],
    url: absoluteUrl("/consultations/"),
    worksFor: { "@id": ids.practice },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Маріупольський державний університет" },
    hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "Магістр психології" },
    knowsAbout: helpWith,
    knowsLanguage: "uk",
  },
];

type Crumb = { name: string; path: string };

// Everything a crawler or a link preview wants from a page: title, description, canonical URL, Open Graph and
// Twitter tags with the page's own preview image, and one schema.org graph that ties the page to the practice.
export function pageMeta({
  title,
  description,
  path,
  image = "/og.png",
  imageAlt,
  crumbs = [],
  schema = [],
  pageType = "WebPage",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  crumbs?: Crumb[];
  schema?: Record<string, unknown>[];
  pageType?: "WebPage" | "ContactPage";
}) {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const alt = imageAlt ?? title;
  const trail = [{ name: "Головна", path: "/" }, ...crumbs];

  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
    { tagName: "link", rel: "canonical", href: url },

    { property: "og:type", content: "website" },
    { property: "og:locale", content: "uk_UA" },
    { property: "og:site_name", content: site.name },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: imageUrl },
    { property: "og:image:secure_url", content: imageUrl },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: alt },

    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          ...graphBase,
          {
            "@type": pageType,
            "@id": `${url}#webpage`,
            url,
            name: title,
            description,
            inLanguage: "uk-UA",
            isPartOf: { "@id": ids.website },
            about: { "@id": ids.practice },
            primaryImageOfPage: { "@type": "ImageObject", url: imageUrl, width: 1200, height: 630 },
            ...(crumbs.length && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
          },
          ...(crumbs.length
            ? [
                {
                  "@type": "BreadcrumbList",
                  "@id": `${url}#breadcrumb`,
                  itemListElement: trail.map((crumb, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: crumb.name,
                    item: absoluteUrl(crumb.path),
                  })),
                },
              ]
            : []),
          ...schema,
        ],
      },
    },
  ];
}

// The two things the practice offers, for the pages that describe them.
export const serviceSchema = {
  consultation: {
    "@type": "Service",
    "@id": absoluteUrl("/consultations/#consultation"),
    name: "Індивідуальна онлайн-консультація психолога",
    serviceType: "Психологічне консультування",
    description: "Особиста зустріч онлайн у Zoom або Google Meet, 50 хвилин. Конфіденційно та у безпечній атмосфері.",
    provider: { "@id": ids.person },
    areaServed: { "@type": "Country", name: "Україна" },
    availableChannel: { "@type": "ServiceChannel", serviceUrl: absoluteUrl("/contact/"), name: "Онлайн-запис" },
    offers: { "@type": "Offer", price: "1500", priceCurrency: "UAH", url: absoluteUrl("/contact/"), availability: "https://schema.org/InStock" },
  },
  group: {
    "@type": "Service",
    "@id": absoluteUrl("/#group"),
    name: "Анонімна група психологічної підтримки БезПерсон",
    serviceType: "Група підтримки",
    description: "Анонімні онлайн-зустрічі у Zoom щосуботи й щонеділі, 40 хвилин, під модерацією психолога.",
    provider: { "@id": ids.practice },
    areaServed: { "@type": "Country", name: "Україна" },
    offers: { "@type": "Offer", price: "0", priceCurrency: "UAH", url: absoluteUrl("/"), availability: "https://schema.org/InStock" },
  },
};
