type DayStep = { time: string; title: string; desc: string }

type DayInLifeDict = {
  title: string
  subtitle: string
  steps: DayStep[]
}

export default function DayInLife({ dict }: { dict: DayInLifeDict }) {
  return (
    <section className="py-24 bg-white" id="dayinlife">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4">{dict.title}</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">{dict.subtitle}</p>
          <div className="w-16 h-1 bg-[#1B5FA8] rounded-full mx-auto mt-6" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#1B5FA8] via-[#E87B3E] to-[#1B5FA8] hidden sm:block" />

          <div className="space-y-10">
            {dict.steps.map((step, i) => (
              <div key={i} className="flex gap-6 sm:gap-8 group">
                {/* Timeline node */}
                <div className="relative flex-shrink-0 hidden sm:flex flex-col items-center">
                  <div className="w-16 h-16 bg-[#E87B3E] text-white rounded-2xl flex items-center justify-center font-bold text-sm shadow-lg shadow-[#E87B3E]/25 group-hover:scale-110 transition-transform duration-200 z-10 relative">
                    {step.time}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 bg-[#F8F9FA] rounded-2xl p-6 border border-gray-100 hover:border-[#1B5FA8]/20 hover:shadow-md transition-all duration-200 group-hover:bg-white">
                  {/* Mobile time badge */}
                  <div className="sm:hidden inline-flex items-center bg-[#E87B3E] text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                    {step.time}
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A2E] mb-3 group-hover:text-[#1B5FA8] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{step.desc}</p>

                  {/* Subtle indicator */}
                  <div className="flex items-center gap-2 mt-4">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-gray-400">
                      {['Tracé & horodaté', 'Calculé automatiquement', 'Mis à jour en temps réel', 'Dossier BPF prêt'][i]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
