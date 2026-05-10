# Svasti Nepal Hospital — Official Website

A modern, responsive single-page application built with Next.js for **Svasti Nepal Hospital**.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Material Symbols Outlined
- **Font**: Inter

## Features

- Clean Apple-inspired UI with white background and light blue accent colors
- SPA navigation with smooth page transitions
- AI-powered pregnancy chat assistant
- Doctor search and filtering
- Research feed and article detail pages
- Patient portal dashboard
- Contact submission form
- Nepali/English translation ready (globe toggle)
- Fully responsive (mobile-first)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # SPA router
│   ├── globals.css         # Global styles
│   └── api/
│       └── chat/route.ts   # AI chat endpoint
├── components/
│   └── svasti/
│       ├── Navbar.tsx
│       ├── Hero.tsx (in HomePage)
│       ├── HomePage.tsx
│       ├── ServicesPage.tsx
│       ├── FindDoctorPage.tsx
│       ├── ResearchFeedPage.tsx
│       ├── ResearchArticlePage.tsx
│       ├── PatientPortalPage.tsx
│       ├── ContactPage.tsx
│       └── Footer.tsx
└── lib/
    ├── db.ts
    └── utils.ts
```

## License

All rights reserved © Svasti Nepal Hospital.
