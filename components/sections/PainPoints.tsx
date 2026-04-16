type PainItem = { title: string; desc: string }

type PainDict = {
  title: string
  items: PainItem[]
}

export default function PainPoints({ dict }: { dict: PainDict }) {
  const icons = ['💸', '🔍', '📄', '😰', '💻', '📦']

  return (
    <section id="pain" className="py-24 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4">{dict.title}</h2>
          <div className="w-16 h-1 bg-[#E87B3E] rounded-full mx-auto" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dict.items.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-6 border-l-4 border-[#E87B3E] shadow-sm hover:shadow-md transition-shadow duration-200 group"
            >
              <div className="flex items-start gap-4">
                <span className="text-2xl flex-shrink-0 mt-0.5">{icons[i]}</span>
                <div>
                  <h3 className="font-semibold text-[#1A1A2E] mb-2 group-hover:text-[#1B5FA8] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
