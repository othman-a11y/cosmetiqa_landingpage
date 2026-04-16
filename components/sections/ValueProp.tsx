type Pillar = { title: string; desc: string }

type ValueDict = {
  badge: string
  title: string
  desc: string
  pillars: Pillar[]
}

const pillarIcons = [
  // Sectoriel / Sector-specific
  <svg key="sector" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
  </svg>,
  // Simple
  <svg key="simple" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>,
  // Rapide / Fast
  <svg key="fast" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>,
]

export default function ValueProp({ dict }: { dict: ValueDict }) {
  const titleLines = dict.title.split('\n')

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <span className="inline-block bg-[#E87B3E]/10 text-[#E87B3E] text-sm font-semibold px-3 py-1 rounded-full mb-6">
              {dict.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] leading-tight mb-6">
              {titleLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="text-gray-600 leading-relaxed mb-10 text-lg">{dict.desc}</p>

            {/* Pillars */}
            <div className="space-y-4">
              {dict.pillars.map((pillar, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 bg-[#F8F9FA] rounded-xl p-4 border border-gray-100"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-[#E87B3E] text-white rounded-lg flex items-center justify-center">
                    {pillarIcons[i]}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1A1A2E] mb-1">{pillar.title}</h3>
                    <p className="text-gray-600 text-sm">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: visual placeholder */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#1B5FA8]/5 to-[#E87B3E]/5 rounded-3xl p-8 border border-gray-100">
              {/* Lab visual */}
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#1B5FA8]/10 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#1B5FA8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-[#1A1A2E] text-sm">Formule #F-2024-089</div>
                    <div className="text-xs text-gray-500">Crème hydratante 50kg</div>
                  </div>
                  <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                    BPF ✓
                  </span>
                </div>
                <div className="space-y-2">
                  {['Eau purifiée', 'Glycérine végétale', 'Acide hyaluronique', 'Huile de jojoba'].map(
                    (ingredient, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#E87B3E] rounded-full flex-shrink-0" />
                        <span className="text-xs text-gray-600 flex-1">{ingredient}</span>
                        <span className="text-xs font-medium text-[#1A1A2E]">
                          {['45.2%', '3.0%', '1.5%', '5.0%'][i]}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Bottom stats */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: '€2.34', label: 'Coût/kg', color: 'text-[#1B5FA8]' },
                  { value: 'LOT-447', label: 'N° de lot', color: 'text-[#E87B3E]' },
                  { value: '100%', label: 'Traçable', color: 'text-green-600' },
                ].map((s) => (
                  <div key={s.label} className="bg-white rounded-xl p-3 text-center shadow-sm">
                    <div className={`text-lg font-bold ${s.color}`}>{s.value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#E87B3E]/10 rounded-full blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-[#1B5FA8]/10 rounded-full blur-xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
