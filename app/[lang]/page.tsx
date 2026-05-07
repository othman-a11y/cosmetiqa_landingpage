import { notFound } from 'next/navigation'
import { getDictionary, hasLocale } from './dictionaries'
import Hero from '@/components/sections/Hero'
import PainPoints from '@/components/sections/PainPoints'
import ValueProp from '@/components/sections/ValueProp'
import Features from '@/components/sections/Features'
import HowItWorks from '@/components/sections/HowItWorks'
import ComparisonTable from '@/components/sections/ComparisonTable'
import Testimonials from '@/components/sections/Testimonials'
import DayInLife from '@/components/sections/DayInLife'
import Onboarding from '@/components/sections/Onboarding'
import Support from '@/components/sections/Support'
import Faq from '@/components/sections/Faq'
import About from '@/components/sections/About'
import BlogPreview from '@/components/sections/BlogPreview'
import CtaFinal from '@/components/sections/CtaFinal'

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = await getDictionary(lang)

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: dict.faq.items.map((item: { q: string; a: string }) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero dict={dict.hero} />
      <PainPoints dict={dict.pain} />
      <ComparisonTable dict={dict.comparison} id="comparison" />
      <ValueProp dict={dict.value} />
      <Features dict={dict.features} id="features" />
      <HowItWorks dict={dict.how} />
      <DayInLife dict={dict.dayinlife} />
      <Testimonials dict={dict.testimonials} id="testimonials" />
      <Support dict={dict.support} />
      <Onboarding dict={dict.onboarding} />
      <Faq dict={dict.faq} />
      <About dict={dict.about} />
      <BlogPreview dict={dict.blog} lang={lang} />
      <CtaFinal dict={dict.cta_final} />
    </>
  )
}
