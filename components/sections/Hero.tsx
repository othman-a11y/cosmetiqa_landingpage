'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

type HeroDict = {
  badge: string
  headline: string
  subheadline: string
  cta_primary: string
  cta_secondary: string
}

export default function Hero({ dict }: { dict: HeroDict }) {
  const headlineLines = dict.headline.split('\n')

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-[#1B5FA8]/5 pt-16">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#1B5FA8]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#E87B3E]/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#1B5FA8]/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-[#1B5FA8]/10 text-[#1B5FA8] text-sm font-semibold px-4 py-2 rounded-full mb-8 border border-[#1B5FA8]/20"
        >
          <span className="w-2 h-2 bg-[#E87B3E] rounded-full animate-pulse" />
          {dict.badge}
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A1A2E] leading-tight mb-6"
        >
          {headlineLines.map((line, i) => (
            <span key={i} className="block">
              {i === 1 ? (
                <span className="text-[#1B5FA8]">{line}</span>
              ) : (
                line
              )}
            </span>
          ))}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10"
        >
          {dict.subheadline}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-[#1B5FA8] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[#1552A0] transition-all duration-200 shadow-lg shadow-[#1B5FA8]/25 hover:shadow-xl hover:shadow-[#1B5FA8]/30 hover:-translate-y-0.5"
          >
            {dict.cta_primary}
          </a>
          <a
            href="#howitworks"
            className="inline-flex items-center justify-center border-2 border-[#1B5FA8] text-[#1B5FA8] font-semibold px-8 py-4 rounded-xl hover:bg-[#1B5FA8]/5 transition-all duration-200"
          >
            {dict.cta_secondary}
          </a>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative max-w-4xl mx-auto"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl shadow-[#1B5FA8]/15 border border-gray-200 bg-white">
            {/* Browser chrome */}
            <div className="bg-gray-100 border-b border-gray-200 px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <div className="flex-1 bg-white rounded-md mx-4 px-3 py-1 text-xs text-gray-400 text-center">
                cosmetiqa.app — Tour de Contrôle des Opérations
              </div>
            </div>
            <Image
              src="/images/dashboard.svg"
              alt="Dashboard Cosmetiqa — Tour de Contrôle des Opérations"
              width={1200}
              height={700}
              className="w-full h-auto"
              priority
              unoptimized
            />
          </div>
          {/* Subtle glow */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1B5FA8]/10 to-transparent rounded-2xl blur-xl transform scale-110" />
        </motion.div>
      </div>
    </section>
  )
}
