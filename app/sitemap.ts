import type { MetadataRoute } from 'next'

const siteUrl = 'https://cosmetiqa.app'

const frBlogSlugs = [
  'conformite-bpf-cosmetiques',
  'digitaliser-production-cosmetique',
  'calcul-cout-formule-cosmetique',
  'tracabilite-matieres-premieres',
  'gestion-stock-labo-cosmetique',
  'audit-bpf-preparation',
]

const enBlogSlugs = [
  'gmp-compliance-cosmetics',
  'digitizing-cosmetic-production',
  'calculating-cosmetic-formula-cost',
  'raw-material-traceability',
  'cosmetic-lab-inventory-management',
  'gmp-audit-preparation',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const blogFr: MetadataRoute.Sitemap = frBlogSlugs.map((slug) => ({
    url: `${siteUrl}/fr/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const blogEn: MetadataRoute.Sitemap = enBlogSlugs.map((slug) => ({
    url: `${siteUrl}/en/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          fr: siteUrl,
          en: `${siteUrl}/en`,
        },
      },
    },
    {
      url: `${siteUrl}/en`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/fr/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/en/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...blogFr,
    ...blogEn,
  ]
}
