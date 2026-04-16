interface OnboardingDict {
  badge: string
  title: string
  subtitle: string
  steps: { number: string; title: string; desc: string }[]
  highlight: { value: string; label: string }
}

export default function Onboarding({ dict }: { dict: OnboardingDict }) {
  return (
    <section className="py-20 bg-[#F8F9FA]" id="onboarding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-[#E87B3E]/10 text-[#E87B3E] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            {dict.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4 whitespace-pre-line">
            {dict.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {dict.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Steps */}
          <div className="lg:col-span-3 space-y-6">
            {dict.steps.map((step, i) => (
              <div key={i} className="flex gap-5 bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-[#1B5FA8]/20 hover:shadow-md transition-all">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#1B5FA8] text-white flex items-center justify-center font-bold text-sm">
                  {step.number}
                </div>
                <div>
                  <h3 className="font-semibold text-[#1A1A2E] mb-1">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right side highlight */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Big stat */}
            <div className="bg-[#1B5FA8] rounded-2xl p-8 text-center text-white">
              <div className="text-5xl font-bold mb-2">{dict.highlight.value}</div>
              <div className="text-blue-200 text-sm font-medium">{dict.highlight.label}</div>
            </div>

            {/* Visual connector arrows */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-3">
              {[
                { icon: "☁️", text: "Cloud — aucune installation locale" },
                { icon: "🔌", text: "Compatible avec vos outils existants" },
                { icon: "📱", text: "PC · Tablette · Mobile" },
                { icon: "🔒", text: "Données sécurisées et hébergées en France" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-gray-700">
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
