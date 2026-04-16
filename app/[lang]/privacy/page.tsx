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
    title: isFr ? 'Politique de confidentialité | Cosmetiqa' : 'Privacy Policy | Cosmetiqa',
    robots: { index: false, follow: false },
  }
}

export default async function PrivacyPage({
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
          {isFr ? 'Politique de confidentialité' : 'Privacy Policy'}
        </h1>
        <p className="text-gray-500 text-sm mb-10">
          {isFr ? 'Dernière mise à jour : avril 2026' : 'Last updated: April 2026'}
        </p>

        <div className="prose prose-gray max-w-none space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">
              {isFr ? '1. Responsable du traitement' : '1. Data Controller'}
            </h2>
            <p>
              {isFr
                ? 'Les données collectées via ce site sont traitées par AIME Solutions, responsable du traitement. Pour toute question relative à vos données personnelles, vous pouvez nous contacter à l\'adresse : info@logistiqa.co.'
                : 'Data collected through this site is processed by AIME Solutions, data controller. For any questions regarding your personal data, you can contact us at: info@logistiqa.co.'}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">
              {isFr ? '2. Données collectées' : '2. Data Collected'}
            </h2>
            <p>
              {isFr
                ? 'Nous collectons uniquement les données que vous nous transmettez volontairement via le formulaire de contact : prénom, nom, adresse email professionnelle, numéro de téléphone, nom du laboratoire et message. Ces données sont utilisées exclusivement pour vous recontacter dans le cadre de votre demande de démonstration.'
                : 'We only collect data you voluntarily submit through the contact form: first name, last name, professional email address, phone number, laboratory name and message. This data is used exclusively to contact you in response to your demo request.'}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">
              {isFr ? '3. Base légale du traitement' : '3. Legal Basis for Processing'}
            </h2>
            <p>
              {isFr
                ? 'Le traitement de vos données repose sur votre consentement explicite, exprimé lors de l\'envoi du formulaire de contact (article 6.1.a du RGPD).'
                : 'The processing of your data is based on your explicit consent, expressed when submitting the contact form (Article 6.1.a of the GDPR).'}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">
              {isFr ? '4. Durée de conservation' : '4. Retention Period'}
            </h2>
            <p>
              {isFr
                ? 'Vos données sont conservées pendant une durée maximale de 3 ans à compter de votre dernière interaction avec nos services, sauf obligation légale contraire.'
                : 'Your data is retained for a maximum of 3 years from your last interaction with our services, unless otherwise required by law.'}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">
              {isFr ? '5. Vos droits' : '5. Your Rights'}
            </h2>
            <p>
              {isFr
                ? 'Conformément au RGPD, vous disposez d\'un droit d\'accès, de rectification, d\'effacement, de portabilité et d\'opposition au traitement de vos données personnelles. Pour exercer ces droits, contactez-nous à info@logistiqa.co. En cas de litige, vous pouvez saisir la CNIL (www.cnil.fr).'
                : 'In accordance with the GDPR, you have the right to access, rectify, erase, port and object to the processing of your personal data. To exercise these rights, contact us at info@logistiqa.co. In case of dispute, you may contact your local data protection authority.'}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#1A1A2E] mb-3">
              {isFr ? '6. Cookies et analytics' : '6. Cookies and Analytics'}
            </h2>
            <p>
              {isFr
                ? 'Ce site utilise Vercel Analytics pour mesurer l\'audience de manière anonymisée. Aucun cookie de traçage publicitaire n\'est utilisé. Les données de navigation collectées sont anonymes et ne permettent pas de vous identifier.'
                : 'This site uses Vercel Analytics to measure audience in an anonymized manner. No advertising tracking cookies are used. Browsing data collected is anonymous and cannot be used to identify you.'}
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
