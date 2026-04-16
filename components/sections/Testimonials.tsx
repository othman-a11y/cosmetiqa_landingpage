type TestimonialItem = { name: string; type: string; quote: string }

type TestimonialsDict = {
  title: string
  subtitle: string
  items: TestimonialItem[]
}

const accentColors = [
  'border-[#1B5FA8]',
  'border-[#E87B3E]',
  'border-green-500',
]

const bgColors = [
  'bg-[#1B5FA8]',
  'bg-[#E87B3E]',
  'bg-green-500',
]

export default function Testimonials({
  dict,
  id,
}: {
  dict: TestimonialsDict
  id?: string
}) {
  return (
    <section id={id ?? 'testimonials'} className="py-24 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4">{dict.title}</h2>
          <p className="text-gray-600 text-lg">{dict.subtitle}</p>
          <div className="w-16 h-1 bg-[#E87B3E] rounded-full mx-auto mt-6" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dict.items.map((item, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl p-8 border-l-4 ${accentColors[i]} shadow-sm hover:shadow-lg transition-shadow duration-200 flex flex-col`}
            >
              {/* Quote mark */}
              <div className="text-5xl text-gray-200 font-serif leading-none mb-4">&ldquo;</div>

              {/* Quote */}
              <p className="text-gray-700 leading-relaxed flex-1 mb-8 text-lg italic">
                {item.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-6 border-t border-gray-100">
                <div
                  className={`w-10 h-10 ${bgColors[i]} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                >
                  {item.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-[#1A1A2E] text-sm">{item.name}</div>
                  <div className="text-gray-500 text-xs mt-0.5">{item.type}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 items-center">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span className="text-yellow-400 text-lg">★★★★★</span>
            <span>Satisfaction client</span>
          </div>
          <div className="w-px h-6 bg-gray-300 hidden sm:block" />
          <div className="text-gray-500 text-sm">
            <span className="font-semibold text-[#1B5FA8]">300+</span> PME dans le monde
          </div>
          <div className="w-px h-6 bg-gray-300 hidden sm:block" />
          <div className="text-gray-500 text-sm">
            <span className="font-semibold text-[#1B5FA8]">30+</span> ans d&apos;expertise
          </div>
        </div>
      </div>
    </section>
  )
}
