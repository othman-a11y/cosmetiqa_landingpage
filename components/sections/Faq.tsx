'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

type FaqItem = { q: string; a: string }

type FaqDict = {
  title: string
  subtitle: string
  items: FaqItem[]
}

export default function Faq({ dict }: { dict: FaqDict }) {
  return (
    <section className="py-24 bg-[#F8F9FA]" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4">{dict.title}</h2>
          <p className="text-gray-600 text-lg">{dict.subtitle}</p>
          <div className="w-16 h-1 bg-[#E87B3E] rounded-full mx-auto mt-6" />
        </div>

        {/* Accordion */}
        <Accordion className="space-y-3">
          {dict.items.map((item, i) => (
            <AccordionItem
              key={i}
              value={String(i)}
              className="bg-white rounded-xl border border-gray-200 px-6 shadow-sm overflow-hidden"
            >
              <AccordionTrigger className="text-[#1A1A2E] font-semibold text-base py-5 hover:no-underline hover:text-[#1B5FA8]">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed pb-5">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* CTA below FAQ */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Vous avez d&apos;autres questions ?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#1B5FA8] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#1552A0] transition-colors"
          >
            Contactez-nous
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
