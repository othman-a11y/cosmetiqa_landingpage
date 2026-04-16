import Link from 'next/link'

type FooterLinks = {
  product: string
  features: string
  comparison: string
  blog: string
  company: string
  about: string
  contact: string
  legal: string
  privacy: string
  terms: string
}

type FooterDict = {
  tagline: string
  links: FooterLinks
  copyright: string
}

export default function Footer({ dict, lang }: { dict: FooterDict; lang: string }) {
  return (
    <footer className="bg-[#1B5FA8] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="md:col-span-1">
            <div className="flex items-baseline mb-4">
              <span className="text-2xl font-bold text-white">Cosme</span>
              <span className="text-2xl font-bold text-[#E87B3E]">T</span>
              <span className="text-2xl font-bold text-white">iqa</span>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed mb-4">{dict.tagline}</p>
            <p className="text-blue-200 text-xs">by AIME Solutions</p>
          </div>

          {/* Product links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              {dict.links.product}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#features"
                  className="text-blue-100 hover:text-white text-sm transition-colors"
                >
                  {dict.links.features}
                </a>
              </li>
              <li>
                <a
                  href="#comparison"
                  className="text-blue-100 hover:text-white text-sm transition-colors"
                >
                  {dict.links.comparison}
                </a>
              </li>
              <li>
                <Link
                  href={`/${lang}/blog`}
                  className="text-blue-100 hover:text-white text-sm transition-colors"
                >
                  {dict.links.blog}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              {dict.links.company}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#about"
                  className="text-blue-100 hover:text-white text-sm transition-colors"
                >
                  {dict.links.about}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-blue-100 hover:text-white text-sm transition-colors"
                >
                  {dict.links.contact}
                </a>
              </li>
              <li>
                <a
                  href="https://www.logistiqa.co/cosmetiqa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-100 hover:text-white text-sm transition-colors"
                >
                  www.logistiqa.co
                </a>
              </li>
            </ul>
          </div>

          {/* Legal + contact */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              {dict.links.legal}
            </h3>
            <ul className="space-y-3 mb-6">
              <li>
                <Link
                  href={`/${lang}/privacy`}
                  className="text-blue-100 hover:text-white text-sm transition-colors"
                >
                  {dict.links.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/terms`}
                  className="text-blue-100 hover:text-white text-sm transition-colors"
                >
                  {dict.links.terms}
                </Link>
              </li>
            </ul>
            <div className="space-y-2">
              <a
                href="tel:+33767906888"
                className="block text-blue-100 hover:text-white text-sm transition-colors"
              >
                +33 7 67 90 68 88
              </a>
              <a
                href="mailto:info@logistiqa.co"
                className="block text-blue-100 hover:text-white text-sm transition-colors"
              >
                info@logistiqa.co
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-blue-400/30 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-blue-200 text-sm">{dict.copyright}</p>
          <div className="flex items-center gap-2 text-blue-200 text-sm">
            <span>Ecosystem Tiqa:</span>
            <span className="font-semibold text-white">Logistiqa</span>
            <span>·</span>
            <span className="font-semibold text-[#E87B3E]">CosmeT</span>
            <span className="font-semibold text-white">iqa</span>
            <span>·</span>
            <span className="font-semibold text-white">Tiqati</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
