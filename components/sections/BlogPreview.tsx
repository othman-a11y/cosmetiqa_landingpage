import Link from 'next/link'

type BlogDict = {
  title: string
  subtitle: string
  cta: string
}

const articles = {
  fr: [
    {
      slug: 'conformite-bpf-cosmetiques',
      category: 'Conformité',
      title: 'BPF cosmétiques : ce que votre dossier de lot doit contenir',
      excerpt:
        'La traçabilité des lots est la pierre angulaire des Bonnes Pratiques de Fabrication cosmétiques. Voici ce qu\'un dossier de lot conforme doit inclure.',
      date: '15 mars 2026',
    },
    {
      slug: 'digitaliser-production-cosmetique',
      category: 'Production',
      title: 'Comment digitaliser sa production cosmétique en 4 semaines',
      excerpt:
        'De nombreux laboratoires hésitent à franchir le pas du numérique. Découvrez un plan d\'action concret pour digitaliser votre production sans disruption.',
      date: '2 mars 2026',
    },
    {
      slug: 'calcul-cout-formule-cosmetique',
      category: 'Gestion',
      title: 'Calculer le vrai coût de revient d\'une formule cosmétique',
      excerpt:
        'Entre les matières premières, l\'emballage, les coûts de production et les pertes, calculer un coût de revient précis est complexe. Nos méthodes.',
      date: '18 février 2026',
    },
  ],
  en: [
    {
      slug: 'gmp-compliance-cosmetics',
      category: 'Compliance',
      title: 'GMP cosmetics: what your batch record must contain',
      excerpt:
        'Batch traceability is the cornerstone of cosmetic Good Manufacturing Practices. Here is what a compliant batch record must include.',
      date: 'March 15, 2026',
    },
    {
      slug: 'digitizing-cosmetic-production',
      category: 'Production',
      title: 'How to digitize your cosmetic production in 4 weeks',
      excerpt:
        'Many laboratories hesitate to take the digital leap. Discover a concrete action plan to digitize your production without disruption.',
      date: 'March 2, 2026',
    },
    {
      slug: 'calculating-cosmetic-formula-cost',
      category: 'Management',
      title: 'Calculating the true cost of a cosmetic formula',
      excerpt:
        'Between raw materials, packaging, production costs and waste, calculating an accurate cost price is complex. Our methods.',
      date: 'February 18, 2026',
    },
  ],
}

const categoryColors: Record<string, string> = {
  Conformité: 'bg-[#1B5FA8]/10 text-[#1B5FA8]',
  Production: 'bg-[#E87B3E]/10 text-[#E87B3E]',
  Gestion: 'bg-green-100 text-green-700',
  Compliance: 'bg-[#1B5FA8]/10 text-[#1B5FA8]',
  Management: 'bg-green-100 text-green-700',
}

export default function BlogPreview({ dict, lang }: { dict: BlogDict; lang: string }) {
  const posts = articles[lang as keyof typeof articles] ?? articles.fr

  return (
    <section className="py-24 bg-[#F8F9FA]" id="blog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-3">{dict.title}</h2>
            <p className="text-gray-600 text-lg">{dict.subtitle}</p>
          </div>
          <Link
            href={`/${lang}/blog`}
            className="flex-shrink-0 inline-flex items-center gap-2 text-[#1B5FA8] font-semibold hover:text-[#1552A0] transition-colors"
          >
            {dict.cta}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((article) => (
            <Link
              key={article.slug}
              href={`/${lang}/blog/${article.slug}`}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200 group border border-gray-100 hover:border-[#1B5FA8]/20 flex flex-col"
            >
              {/* Image placeholder */}
              <div className="h-44 bg-gradient-to-br from-[#1B5FA8]/10 to-[#E87B3E]/10 flex items-center justify-center group-hover:from-[#1B5FA8]/15 group-hover:to-[#E87B3E]/15 transition-all duration-200">
                <div className="w-16 h-16 bg-white/60 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#1B5FA8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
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
                  <span className="text-xs text-gray-400">{article.date}</span>
                </div>

                <h3 className="font-bold text-[#1A1A2E] mb-3 leading-snug group-hover:text-[#1B5FA8] transition-colors flex-1">
                  {article.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                <span className="text-[#1B5FA8] text-sm font-semibold group-hover:text-[#E87B3E] transition-colors flex items-center gap-1">
                  {lang === 'fr' ? 'Lire l\'article' : 'Read article'}
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
