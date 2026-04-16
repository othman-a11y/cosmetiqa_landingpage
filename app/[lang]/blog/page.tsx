import Link from 'next/link'
import { notFound } from 'next/navigation'
import { hasLocale } from '../dictionaries'

const articles = {
  fr: [
    {
      slug: 'conformite-bpf-cosmetiques',
      category: 'Conformité',
      title: 'BPF cosmétiques : ce que votre dossier de lot doit contenir',
      excerpt:
        'La traçabilité des lots est la pierre angulaire des Bonnes Pratiques de Fabrication cosmétiques. Voici ce qu\'un dossier de lot conforme doit inclure pour satisfaire aux exigences réglementaires et faciliter vos audits.',
      date: '15 mars 2026',
      readTime: '8 min',
    },
    {
      slug: 'digitaliser-production-cosmetique',
      category: 'Production',
      title: 'Comment digitaliser sa production cosmétique en 4 semaines',
      excerpt:
        'De nombreux laboratoires hésitent à franchir le pas du numérique. Découvrez un plan d\'action concret pour digitaliser votre production sans perturber votre activité.',
      date: '2 mars 2026',
      readTime: '6 min',
    },
    {
      slug: 'calcul-cout-formule-cosmetique',
      category: 'Gestion',
      title: 'Calculer le vrai coût de revient d\'une formule cosmétique',
      excerpt:
        'Entre les matières premières, l\'emballage, les coûts de production et les pertes, calculer un coût de revient précis est complexe. Nos méthodes et outils pour y parvenir.',
      date: '18 février 2026',
      readTime: '10 min',
    },
    {
      slug: 'tracabilite-matieres-premieres',
      category: 'Traçabilité',
      title: 'Traçabilité des matières premières : enjeux et solutions',
      excerpt:
        'La traçabilité des matières premières est essentielle pour la sécurité des consommateurs et la conformité réglementaire. Comment la mettre en place efficacement ?',
      date: '5 février 2026',
      readTime: '7 min',
    },
    {
      slug: 'gestion-stock-labo-cosmetique',
      category: 'Stock',
      title: 'Gestion de stock pour laboratoire cosmétique : les meilleures pratiques',
      excerpt:
        'Un stock bien géré est la base d\'une production fluide. Découvrez comment optimiser votre gestion de stock pour éviter les ruptures et les surcoûts.',
      date: '22 janvier 2026',
      readTime: '9 min',
    },
    {
      slug: 'audit-bpf-preparation',
      category: 'Conformité',
      title: 'Se préparer à un audit BPF : checklist complète',
      excerpt:
        'Un audit BPF peut intervenir à tout moment. Voici une checklist complète pour vous y préparer sereinement et maximiser vos chances de réussite.',
      date: '10 janvier 2026',
      readTime: '12 min',
    },
  ],
  en: [
    {
      slug: 'gmp-compliance-cosmetics',
      category: 'Compliance',
      title: 'GMP cosmetics: what your batch record must contain',
      excerpt:
        'Batch traceability is the cornerstone of cosmetic Good Manufacturing Practices. Here is what a compliant batch record must include to meet regulatory requirements and facilitate your audits.',
      date: 'March 15, 2026',
      readTime: '8 min',
    },
    {
      slug: 'digitizing-cosmetic-production',
      category: 'Production',
      title: 'How to digitize your cosmetic production in 4 weeks',
      excerpt:
        'Many laboratories hesitate to take the digital leap. Discover a concrete action plan to digitize your production without disrupting your operations.',
      date: 'March 2, 2026',
      readTime: '6 min',
    },
    {
      slug: 'calculating-cosmetic-formula-cost',
      category: 'Management',
      title: 'Calculating the true cost of a cosmetic formula',
      excerpt:
        'Between raw materials, packaging, production costs and waste, calculating an accurate cost price is complex. Our methods and tools to achieve this.',
      date: 'February 18, 2026',
      readTime: '10 min',
    },
    {
      slug: 'raw-material-traceability',
      category: 'Traceability',
      title: 'Raw material traceability: challenges and solutions',
      excerpt:
        'Raw material traceability is essential for consumer safety and regulatory compliance. How to implement it effectively?',
      date: 'February 5, 2026',
      readTime: '7 min',
    },
    {
      slug: 'cosmetic-lab-inventory-management',
      category: 'Inventory',
      title: 'Inventory management for cosmetic laboratory: best practices',
      excerpt:
        'Well-managed inventory is the foundation of smooth production. Discover how to optimize your inventory management to avoid shortages and excess costs.',
      date: 'January 22, 2026',
      readTime: '9 min',
    },
    {
      slug: 'gmp-audit-preparation',
      category: 'Compliance',
      title: 'Preparing for a GMP audit: complete checklist',
      excerpt:
        'A GMP audit can happen at any time. Here is a complete checklist to prepare calmly and maximize your chances of success.',
      date: 'January 10, 2026',
      readTime: '12 min',
    },
  ],
}

const categoryColors: Record<string, string> = {
  Conformité: 'bg-[#1B5FA8]/10 text-[#1B5FA8]',
  Production: 'bg-[#E87B3E]/10 text-[#E87B3E]',
  Gestion: 'bg-green-100 text-green-700',
  Traçabilité: 'bg-purple-100 text-purple-700',
  Stock: 'bg-yellow-100 text-yellow-700',
  Compliance: 'bg-[#1B5FA8]/10 text-[#1B5FA8]',
  Management: 'bg-green-100 text-green-700',
  Traceability: 'bg-purple-100 text-purple-700',
  Inventory: 'bg-yellow-100 text-yellow-700',
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()

  const posts = articles[lang as keyof typeof articles] ?? articles.fr
  const isFr = lang === 'fr'

  return (
    <div className="min-h-screen bg-[#F8F9FA] pt-16">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#1B5FA8] to-[#1552A0] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/${lang}`}
            className="inline-flex items-center gap-2 text-blue-200 hover:text-white text-sm mb-8 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {isFr ? 'Retour au site' : 'Back to site'}
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {isFr ? 'Ressources pour les labos' : 'Resources for labs'}
          </h1>
          <p className="text-blue-100 text-xl max-w-2xl">
            {isFr
              ? 'Conseils, bonnes pratiques et guides pour les laboratoires cosmétiques'
              : 'Tips, best practices and guides for cosmetic laboratories'}
          </p>
        </div>
      </div>

      {/* Articles grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((article) => (
            <Link
              key={article.slug}
              href={`/${lang}/blog/${article.slug}`}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200 group border border-gray-100 hover:border-[#1B5FA8]/20 flex flex-col"
            >
              {/* Image placeholder */}
              <div className="h-44 bg-gradient-to-br from-[#1B5FA8]/10 to-[#E87B3E]/10 flex items-center justify-center group-hover:from-[#1B5FA8]/15 group-hover:to-[#E87B3E]/15 transition-all duration-200">
                <div className="w-16 h-16 bg-white/60 rounded-2xl flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-[#1B5FA8]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                    />
                  </svg>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      categoryColors[article.category] ?? 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-400">{article.readTime}</span>
                </div>

                <h2 className="font-bold text-[#1A1A2E] mb-3 leading-snug group-hover:text-[#1B5FA8] transition-colors flex-1 text-lg">
                  {article.title}
                </h2>

                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-400">{article.date}</span>
                  <span className="text-[#1B5FA8] text-sm font-semibold group-hover:text-[#E87B3E] transition-colors flex items-center gap-1">
                    {isFr ? 'Lire' : 'Read'}
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
