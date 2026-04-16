# Cosmetiqa — Landing Page

Landing page bilingue (FR/EN) pour [Cosmetiqa](https://cosmetiqa.app), construite avec Next.js 16 App Router, Tailwind CSS v4 et Framer Motion.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Styling:** Tailwind CSS v4 (configuration via CSS)
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Email:** Resend
- **Analytics:** Vercel Analytics
- **i18n:** Dictionnaires JSON (`/dictionaries/fr.json`, `/dictionaries/en.json`)

## Installation

```bash
npm install
```

Copier le fichier d'environnement et renseigner les variables :

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `RESEND_API_KEY` | Clé API Resend pour l'envoi des emails du formulaire de contact |
| `CONTACT_EMAIL` | Adresse email de destination des soumissions de formulaire |

## Développement

```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000). La route `/` redirige automatiquement vers `/fr`.

## Build

```bash
npm run build
npm start
```

## Structure

```
app/
├── [lang]/          # Routes localisées (/fr, /en)
│   ├── page.tsx     # Landing page principale
│   ├── blog/        # Blog (liste + articles)
│   ├── privacy/     # Politique de confidentialité
│   └── terms/       # CGU
├── api/contact/     # API route — envoi email via Resend
├── robots.ts        # robots.txt
└── sitemap.ts       # sitemap.xml

components/
├── layout/          # Navbar, Footer
├── sections/        # Sections de la landing page
└── ui/              # Composants UI (accordion, badge, button, card)

dictionaries/        # Traductions FR/EN en JSON
public/images/       # Assets statiques
```

## Déploiement

Ce projet est déployé sur [Vercel](https://vercel.com). Les variables d'environnement doivent être configurées dans les **Settings > Environment Variables** du projet Vercel.
