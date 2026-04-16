'use client'

import { useState } from 'react'
import Image from 'next/image'

type HowStep = { label: string; title: string; desc: string }

type HowDict = {
  title: string
  subtitle: string
  steps: HowStep[]
}

const stepImages = [
  { src: '/images/screen-1.svg', alt: 'Cosmetiqa — Réception de marchandises et contrôle qualité' },
  { src: '/images/screen-2.svg', alt: 'Cosmetiqa — Ordre de fabrication guidé' },
  { src: '/images/screen-3.svg', alt: 'Cosmetiqa — Traçabilité complète du lot' },
]

export default function HowItWorks({ dict }: { dict: HowDict }) {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section id="howitworks" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4">{dict.title}</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">{dict.subtitle}</p>
          <div className="w-16 h-1 bg-[#E87B3E] rounded-full mx-auto mt-6" />
        </div>

        {/* Tab navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {dict.steps.map((step, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                activeTab === i
                  ? 'bg-[#1B5FA8] text-white shadow-lg shadow-[#1B5FA8]/25'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  activeTab === i ? 'bg-white/20 text-white' : 'bg-[#1B5FA8]/10 text-[#1B5FA8]'
                }`}
              >
                {i + 1}
              </span>
              {step.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-[#E87B3E] text-white rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0">
                {activeTab + 1}
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A2E]">{dict.steps[activeTab].title}</h3>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">{dict.steps[activeTab].desc}</p>

            {/* Step indicators */}
            <div className="flex gap-2 mt-8">
              {dict.steps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeTab === i ? 'bg-[#1B5FA8] w-8' : 'bg-gray-300 w-4 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: screenshot — fixed height so layout never jumps between tabs */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/8 aspect-[16/10]">
              <Image
                src={stepImages[activeTab].src}
                alt={stepImages[activeTab].alt}
                fill
                unoptimized
                className="object-cover object-top"
              />
            </div>
            <div className="absolute inset-0 -z-10 bg-[#1B5FA8]/8 rounded-2xl blur-2xl transform scale-110" />
          </div>
        </div>
      </div>
    </section>
  )
}
