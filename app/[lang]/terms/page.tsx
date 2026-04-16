import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { hasLocale } from '../dictionaries'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const isFr = lang === 'fr'
  return {
    title: isFr ? 'Mentions légales | Cosmetiqa' : 'Legal Notice | Cosmetiqa',
    robots: { index: false, follow: false },
  }
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const isFr = lang === 'fr'

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link
          href={`/${lang}`}
          className="inline-flex items-center gap-2 text-[#1B5FA8] text-sm mb-8 hover:text-[#1552A0] transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {isFr ? 'Retour au site' : 'Back to site'}
        </Link>

        <h1 className="text-3xl font-bold text-[#1A1A2E] mb-2">
          {isFr ? 'Mentions légales' : 'Legal Notice'}
        </h1>
        <p className="text-gray-500 text-sm mb-10">
          {isFr ? 'Dernière mise à jour : avril 2026' : 'Last updated: April 2026'}
        </p>

        <div className="prose prose-gray max-w-none space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">
              {isFr ? '1. Éditeur du site' : '1. Site Publisher'}
            </h2>
            <p>
              {isFr ? (
                <>
                  <strong>AIME Solutions</strong><br />
                  Email : info@logistiqa.co<br />
                  Site web : cosmetiqa.app
                </>
              ) : (
                <>
                  <strong>AIME Solutions</strong><br />
                  Email: info@logistiqa.co<br />
                  Website: cosmetiqa.app
                </>
              )}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">
              {isFr ? '2. Hébergement' : '2. Hosting'}
            </h2>
            <p>
              {isFr
                ? 'Ce site est hébergé par Vercel Inc., 340 Pine Street, Suite 701, San Francisco, CA 94104, États-Unis (vercel.com).'
                : 'This site is hosted by Vercel Inc., 340 Pine Street, Suite 701, San Francisco, CA 94104, United States (vercel.com).'}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">
              {isFr ? '3. Propriété intellectuelle' : '3. Intellectual Property'}
            </h2>
            <p>
              {isFr
                ? 'L\'ensemble du contenu de ce site (textes, images, graphiques, logo) est la propriété exclusive d\'AIME Solutions et est protégé par les lois françaises et internationales relatives à la propriété intellectuelle. Toute reproduction, même partielle, est interdite sans autorisation préalable écrite.'
                : 'All content on this site (texts, images, graphics, logo) is the exclusive property of AIME Solutions and is protected by French and international intellectual property laws. Any reproduction, even partial, is prohibited without prior written authorization.'}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">
              {isFr ? '4. Limitation de responsabilité' : '4. Limitation of Liability'}
            </h2>
            <p>
              {isFr
                ? 'AIME Solutions s\'efforce d\'assurer l\'exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, nous ne pouvons garantir l\'exactitude, la précision ou l\'exhaustivité des informations mises à disposition. AIME Solutions décline toute responsabilité pour tout dommage résultant de l\'utilisation du site.'
                : 'AIME Solutions strives to ensure the accuracy and updating of information published on this site. However, we cannot guarantee the accuracy, precision or completeness of the information provided. AIME Solutions disclaims any liability for any damage resulting from the use of the site.'}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">
              {isFr ? '5. Droit applicable' : '5. Applicable Law'}
            </h2>
            <p>
              {isFr
                ? 'Les présentes mentions légales sont soumises au droit français. En cas de litige, les tribunaux français seront seuls compétents.'
                : 'These legal notices are subject to French law. In case of dispute, French courts shall have exclusive jurisdiction.'}
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
