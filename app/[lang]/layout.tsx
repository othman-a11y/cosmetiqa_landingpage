import { Inter } from 'next/font/google'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { hasLocale, getDictionary } from './dictionaries'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Analytics } from '@vercel/analytics/next'
import '../globals.css'

const inter = Inter({ subsets: ['latin'] })

const siteUrl = 'https://cosmetiqa.app'

const metaFr = {
  title: 'Cosmetiqa — ERP cosmétique pour laboratoires | Traçabilité BPF simplifiée',
  description: 'Cosmetiqa centralise votre production cosmétique : formulation, fabrication, traçabilité BPF et stock dans un seul outil simple. Déploiement en quelques semaines.',
  keywords: 'ERP cosmétique, logiciel laboratoire cosmétique, traçabilité BPF, gestion production cosmétique, ordre de fabrication, conformité BPF PME',
}

const metaEn = {
  title: 'Cosmetiqa — Cosmetics ERP for Laboratories | Simplified GMP Traceability',
  description: 'Cosmetiqa centralizes your cosmetics production: formulation, manufacturing, GMP traceability and inventory in one simple tool. Deployed in weeks.',
  keywords: 'cosmetics ERP, cosmetic laboratory software, GMP traceability, cosmetic production management, manufacturing order, GMP compliance',
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const meta = lang === 'en' ? metaEn : metaFr
  const canonical = lang === 'fr' ? siteUrl : `${siteUrl}/en`

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: 'AIME Solutions' }],
    creator: 'AIME Solutions',
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical,
      languages: {
        'fr': siteUrl,
        'en': `${siteUrl}/en`,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
      siteName: 'Cosmetiqa',
      locale: lang === 'en' ? 'en_US' : 'fr_FR',
      type: 'website',
      images: [
        {
          url: `${siteUrl}/images/og-image.png`,
          width: 1200,
          height: 630,
          alt: 'Cosmetiqa — ERP cosmétique pour laboratoires',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [`${siteUrl}/images/og-image.png`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  }
}

export async function generateStaticParams() {
  return [{ lang: 'fr' }, { lang: 'en' }]
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AIME Solutions',
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  sameAs: ['https://www.linkedin.com/company/cosmetiqa'],
}

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Cosmetiqa',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: siteUrl,
  description: 'ERP cosmétique pour laboratoires — formulation, fabrication, traçabilité BPF et gestion des stocks dans un seul outil.',
  offers: {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    price: '0',
    description: 'Sur devis — abonnement mensuel flexible',
  },
  creator: {
    '@type': 'Organization',
    name: 'AIME Solutions',
  },
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  return (
    <html lang={lang} className={inter.className}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
      </head>
      <body className="bg-white text-[#1A1A2E] antialiased">
        <Navbar dict={dict.nav} lang={lang} />
        <main>{children}</main>
        <Footer dict={dict.footer} lang={lang} />
        <Analytics />
      </body>
    </html>
  )
}
