import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstname, lastname, email, phone, company, message } = body

    if (!firstname || !email || !company) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 })
    }

    await resend.emails.send({
      from: 'Cosmetiqa <contact@logistiqa.co>',
      to: process.env.CONTACT_EMAIL ?? 'info@logistiqa.co',
      cc: ['othman@logistiqa.co', 'nassiba@logistiqa.co'],
      replyTo: email,
      subject: `Demande de démo — ${company}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #1B5FA8; padding: 24px; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 20px;">Nouvelle demande de démo Cosmetiqa</h1>
          </div>
          <div style="background: #f8f9fa; padding: 24px; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #666; font-size: 14px; width: 140px;">Prénom</td><td style="padding: 8px 0; font-weight: bold;">${firstname}</td></tr>
              <tr><td style="padding: 8px 0; color: #666; font-size: 14px;">Nom</td><td style="padding: 8px 0; font-weight: bold;">${lastname ?? '—'}</td></tr>
              <tr><td style="padding: 8px 0; color: #666; font-size: 14px;">Email</td><td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #1B5FA8;">${email}</a></td></tr>
              <tr><td style="padding: 8px 0; color: #666; font-size: 14px;">Téléphone</td><td style="padding: 8px 0;">${phone ?? '—'}</td></tr>
              <tr><td style="padding: 8px 0; color: #666; font-size: 14px;">Laboratoire</td><td style="padding: 8px 0; font-weight: bold; color: #E87B3E;">${company}</td></tr>
              ${message ? `<tr><td style="padding: 8px 0; color: #666; font-size: 14px; vertical-align: top;">Message</td><td style="padding: 8px 0;">${message}</td></tr>` : ''}
            </table>
            <div style="margin-top: 24px; padding: 16px; background: white; border-radius: 6px; border-left: 4px solid #1B5FA8;">
              <p style="margin: 0; font-size: 13px; color: #666;">Répondez directement à cet email pour contacter <strong>${firstname}</strong> à <a href="mailto:${email}">${email}</a></p>
            </div>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json({ success: false, error: 'Failed to send email' }, { status: 500 })
  }
}
