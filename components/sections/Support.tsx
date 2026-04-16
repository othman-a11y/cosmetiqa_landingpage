import { Headphones, GraduationCap, Shield, RefreshCw } from 'lucide-react'

interface SupportDict {
  badge: string
  title: string
  subtitle: string
  items: { icon: string; title: string; desc: string }[]
  testimonial: { quote: string; author: string; company: string }
}

const iconMap: Record<string, React.ElementType> = {
  headset: Headphones,
  graduation: GraduationCap,
  shield: Shield,
  refresh: RefreshCw,
}

export default function Support({ dict }: { dict: SupportDict }) {
  return (
    <section className="py-20 bg-white" id="support">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-[#1B5FA8]/10 text-[#1B5FA8] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            {dict.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] mb-4 whitespace-pre-line">
            {dict.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {dict.subtitle}
          </p>
        </div>

        {/* 4 feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {dict.items.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Shield
            return (
              <div key={i} className="bg-[#F8F9FA] rounded-xl p-6 border border-gray-100 hover:border-[#E87B3E]/30 hover:shadow-md transition-all group">
                <div className="w-12 h-12 rounded-xl bg-[#E87B3E]/10 flex items-center justify-center mb-4 group-hover:bg-[#E87B3E]/20 transition-colors">
                  <Icon className="w-5 h-5 text-[#E87B3E]" />
                </div>
                <h3 className="font-semibold text-[#1A1A2E] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Testimonial */}
        <div className="max-w-2xl mx-auto bg-gradient-to-br from-[#1B5FA8] to-[#1552A0] rounded-2xl p-8 text-white text-center">
          <div className="text-4xl mb-4 opacity-50">"</div>
          <blockquote className="text-lg font-medium leading-relaxed mb-6">
            {dict.testimonial.quote}
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
              {dict.testimonial.author.charAt(0)}
            </div>
            <div className="text-left">
              <div className="font-semibold text-sm">{dict.testimonial.author}</div>
              <div className="text-blue-200 text-xs">{dict.testimonial.company}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
