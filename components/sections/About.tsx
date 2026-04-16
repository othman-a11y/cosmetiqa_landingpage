type AboutStat = { value: string; label: string }

type AboutDict = {
  title: string
  subtitle: string
  desc: string
  stats: AboutStat[]
}

export default function About({ dict }: { dict: AboutDict }) {
  return (
    <section className="py-24 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: content */}
          <div>
            <span className="inline-block bg-[#1B5FA8]/10 text-[#1B5FA8] text-sm font-semibold px-3 py-1 rounded-full mb-4">
              {dict.subtitle}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-6">{dict.title}</h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-10">{dict.desc}</p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {dict.stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-[#1B5FA8] mb-1">{stat.value}</div>
                  <div className="text-gray-500 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: ecosystem visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#1B5FA8]/5 to-[#E87B3E]/5 rounded-3xl p-10 border border-gray-100">
              <div className="text-center mb-8">
                <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Écosystème Tiqa
                </div>
                <div className="text-[#1A1A2E] font-medium">by AIME Solutions</div>
              </div>

              {/* Ecosystem logos */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: 'Logistiqa', color: 'text-[#1B5FA8]', desc: 'Supply chain' },
                  { name: 'CosmeT\u200Biqa', color: 'text-[#E87B3E]', desc: 'Production cosmétique', highlight: true },
                  { name: 'Tiqati', color: 'text-green-600', desc: 'Distribution' },
                ].map((product, i) => (
                  <div
                    key={i}
                    className={`bg-white rounded-2xl p-5 text-center shadow-sm border-2 transition-all duration-200 hover:shadow-md ${
                      product.highlight
                        ? 'border-[#E87B3E]/40 ring-2 ring-[#E87B3E]/20'
                        : 'border-transparent hover:border-gray-200'
                    }`}
                  >
                    <div className={`text-lg font-bold ${product.color} mb-1`}>{product.name}</div>
                    <div className="text-xs text-gray-500">{product.desc}</div>
                    {product.highlight && (
                      <div className="mt-2 text-xs bg-[#E87B3E]/10 text-[#E87B3E] px-2 py-0.5 rounded-full font-medium inline-block">
                        Vous êtes ici
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* AIME Solutions branding */}
              <div className="mt-8 pt-8 border-t border-gray-200 text-center">
                <div className="text-sm text-gray-500">
                  <span className="font-semibold text-[#1A1A2E]">AIME Solutions</span> — Éditeur & intégrateur
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  www.logistiqa.co · info@logistiqa.co
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
