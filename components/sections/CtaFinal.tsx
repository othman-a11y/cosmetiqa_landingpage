'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

type FormDict = {
  firstname: string
  lastname: string
  email: string
  phone: string
  company: string
  message: string
  submit: string
  success: string
  sending: string
  error: string
}

type ContactDict = {
  phone: string
  email: string
  deploy: string
  compliant: string
}

type CtaDict = {
  title: string
  subtitle: string
  form: FormDict
  contact: ContactDict
}

const schema = z.object({
  firstname: z.string().min(1, 'Requis'),
  lastname: z.string().min(1, 'Requis'),
  email: z.string().email('Email invalide'),
  phone: z.string().optional(),
  company: z.string().min(1, 'Requis'),
  message: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function CtaFinal({ dict }: { dict: CtaDict }) {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setSubmitting(true)
    setSubmitError(false)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        setSubmitError(true)
      } else {
        setSubmitted(true)
      }
    } catch {
      setSubmitError(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-[#1B5FA8] to-[#1552A0] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#E87B3E]/10 rounded-full" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-white/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: info */}
          <div className="text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">{dict.title}</h2>
            <p className="text-blue-100 text-xl mb-10">{dict.subtitle}</p>

            {/* Benefits */}
            <div className="space-y-4 mb-10">
              {[dict.contact.deploy, dict.contact.compliant].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#E87B3E] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-blue-100">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Contact info */}
            <div className="space-y-4 pt-8 border-t border-white/20">
              <a
                href={`tel:${dict.contact.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 text-white hover:text-[#E87B3E] transition-colors group"
              >
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-[#E87B3E]/20 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="font-medium">{dict.contact.phone}</span>
              </a>
              <a
                href={`mailto:${dict.contact.email}`}
                className="flex items-center gap-3 text-white hover:text-[#E87B3E] transition-colors group"
              >
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-[#E87B3E]/20 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="font-medium">{dict.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-black/20">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">{dict.form.success}</h3>
                <p className="text-gray-500 text-sm">info@logistiqa.co</p>
              </div>
            ) : (
              <>
              {submitError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                  {dict.form.error}
                </div>
              )}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Row 1: firstname + lastname */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {dict.form.firstname} <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register('firstname')}
                      type="text"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#1B5FA8]/30 focus:border-[#1B5FA8] transition-colors"
                      placeholder={dict.form.firstname}
                    />
                    {errors.firstname && (
                      <p className="text-red-500 text-xs mt-1">{errors.firstname.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {dict.form.lastname} <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register('lastname')}
                      type="text"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#1B5FA8]/30 focus:border-[#1B5FA8] transition-colors"
                      placeholder={dict.form.lastname}
                    />
                    {errors.lastname && (
                      <p className="text-red-500 text-xs mt-1">{errors.lastname.message}</p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    {dict.form.email} <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#1B5FA8]/30 focus:border-[#1B5FA8] transition-colors"
                    placeholder="votre@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                  )}
                </div>

                {/* Row: phone + company */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {dict.form.phone}
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#1B5FA8]/30 focus:border-[#1B5FA8] transition-colors"
                      placeholder="+33 6 00 00 00 00"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {dict.form.company} <span className="text-red-500">*</span>
                    </label>
                    <input
                      {...register('company')}
                      type="text"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#1B5FA8]/30 focus:border-[#1B5FA8] transition-colors"
                      placeholder="Lab XYZ"
                    />
                    {errors.company && (
                      <p className="text-red-500 text-xs mt-1">{errors.company.message}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    {dict.form.message}
                  </label>
                  <textarea
                    {...register('message')}
                    rows={3}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#1B5FA8]/30 focus:border-[#1B5FA8] transition-colors resize-none"
                    placeholder="..."
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#1B5FA8] text-white font-semibold py-3.5 rounded-xl hover:bg-[#1552A0] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-[#1B5FA8]/25 hover:shadow-xl hover:shadow-[#1B5FA8]/30"
                >
                  {submitting ? dict.form.sending : dict.form.submit}
                </button>

                <p className="text-xs text-gray-400 text-center">
                  Réponse sous 24h — Aucun engagement requis
                </p>
              </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
