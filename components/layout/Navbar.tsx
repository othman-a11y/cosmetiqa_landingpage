'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

type NavDict = {
  features: string
  comparison: string
  testimonials: string
  blog: string
  cta: string
}

export default function Navbar({ dict, lang }: { dict: NavDict; lang: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const otherLang = lang === 'fr' ? 'en' : 'fr'
  const otherPath = pathname.replace(`/${lang}`, `/${otherLang}`)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={`/${lang}`} className="flex items-center">
            <Image src="/images/logo.png" alt="Cosmetiqa" width={160} height={40} className="h-9 w-auto" priority />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-sm font-medium text-gray-600 hover:text-[#1B5FA8] transition-colors"
            >
              {dict.features}
            </a>
            <a
              href="#comparison"
              className="text-sm font-medium text-gray-600 hover:text-[#1B5FA8] transition-colors"
            >
              {dict.comparison}
            </a>
            <a
              href="#testimonials"
              className="text-sm font-medium text-gray-600 hover:text-[#1B5FA8] transition-colors"
            >
              {dict.testimonials}
            </a>
            <Link
              href={`/${lang}/blog`}
              className="text-sm font-medium text-gray-600 hover:text-[#1B5FA8] transition-colors"
            >
              {dict.blog}
            </Link>
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href={otherPath}
              className="text-xs font-semibold text-gray-500 hover:text-[#1B5FA8] uppercase tracking-wider border border-gray-200 rounded px-2 py-1 transition-colors"
            >
              {otherLang}
            </Link>
            <a
              href="#contact"
              className="bg-[#1B5FA8] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1552A0] transition-colors"
            >
              {dict.cta}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <a
            href="#features"
            onClick={() => setOpen(false)}
            className="block text-sm font-medium text-gray-700 py-2"
          >
            {dict.features}
          </a>
          <a
            href="#comparison"
            onClick={() => setOpen(false)}
            className="block text-sm font-medium text-gray-700 py-2"
          >
            {dict.comparison}
          </a>
          <a
            href="#testimonials"
            onClick={() => setOpen(false)}
            className="block text-sm font-medium text-gray-700 py-2"
          >
            {dict.testimonials}
          </a>
          <Link
            href={`/${lang}/blog`}
            onClick={() => setOpen(false)}
            className="block text-sm font-medium text-gray-700 py-2"
          >
            {dict.blog}
          </Link>
          <div className="flex items-center gap-3 pt-2">
            <Link
              href={otherPath}
              className="text-xs font-semibold text-gray-500 uppercase border border-gray-200 rounded px-2 py-1"
            >
              {otherLang}
            </Link>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="bg-[#1B5FA8] text-white text-sm font-semibold px-4 py-2 rounded-lg"
            >
              {dict.cta}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
