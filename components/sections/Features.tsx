type FeatureItem = { title: string; desc: string }

type FeaturesDict = {
  title: string
  subtitle: string
  tier1: FeatureItem[]
  tier2_title: string
  tier2: FeatureItem[]
}

const tier1Icons = [
  <svg key="cost" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
  <svg key="protocol" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>,
  <svg key="bpf" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>,
]

const tier2Icons = ['📦', '🔄', '📱', '🗂️', '🔗']

export default function Features({ dict, id }: { dict: FeaturesDict; id?: string }) {
  return (
    <section id={id ?? 'features'} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4">{dict.title}</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">{dict.subtitle}</p>
          <div className="w-16 h-1 bg-[#1B5FA8] rounded-full mx-auto mt-6" />
        </div>

        {/* Tier 1 - main features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {dict.tier1.map((feature, i) => (
            <div
              key={i}
              className="relative bg-gradient-to-br from-[#1B5FA8]/5 to-white rounded-2xl p-8 border border-[#1B5FA8]/10 hover:border-[#1B5FA8]/30 transition-all duration-200 hover:shadow-lg hover:shadow-[#1B5FA8]/5 group"
            >
              <div className="w-14 h-14 bg-[#E87B3E] text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200">
                {tier1Icons[i]}
              </div>
              <h3 className="text-xl font-bold text-[#1A1A2E] mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-2xl">
                <div className="absolute top-2 right-2 w-3 h-3 bg-[#E87B3E]/20 rounded-full" />
              </div>
            </div>
          ))}
        </div>

        {/* Tier 2 divider */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-px bg-gray-200" />
          <h3 className="text-base font-semibold text-gray-500 px-4 text-center whitespace-nowrap">
            {dict.tier2_title}
          </h3>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Tier 2 - advanced features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {dict.tier2.map((feature, i) => (
            <div
              key={i}
              className="bg-[#F8F9FA] rounded-xl p-5 hover:bg-white hover:shadow-md transition-all duration-200 border border-transparent hover:border-gray-200 group"
            >
              <span className="text-2xl mb-3 block">{tier2Icons[i]}</span>
              <h4 className="font-semibold text-[#1A1A2E] text-sm mb-2 group-hover:text-[#1B5FA8] transition-colors">
                {feature.title}
              </h4>
              <p className="text-gray-500 text-xs leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
