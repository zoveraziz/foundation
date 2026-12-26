# আল-ইহসান ফাউন্ডেশন (Al-Ihsan Foundation)

Next.js App Router portal for **Al-Ihsan Foundation** — transparency ledger, project management showcase, 20-year archive, donor directory, committee roster, and digital appeal letter generator.

## Tech Stack
- **Next.js 16 (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v3**
- **Chart.js** for financial & country-wise analytics
- **Lucide React** icons
- **Google Fonts**: Hind Siliguri & Inter via `next/font/google`

## Data Layer (No Database Yet)
All sample data is centralized in [`lib/data.ts`](./lib/data.ts) so a database (e.g., Supabase, PostgreSQL, or MongoDB) can be connected cleanly in the next phase without rewriting UI components.

## Routes
- `/` — Home (hero, impact proof, featured projects, quick donation widget, FAQ)
- `/about` — Origin story, mission/vision/governance, 2026–2030 roadmap
- `/projects` — Filterable & searchable project directory
- `/projects/[slug]` — Dedicated project page (overview, donors, expenses, field updates, digital receipt)
- `/donors` — Global & local donors with country summary cards and chart
- `/transparency` — Financial transparency dashboard with charts and printable ledger
- `/archive` — 20-year archive timeline with era filter
- `/committee` — Executive committee, advisory board, and volunteers
- `/donate` — Payment channels and project-wise appeal letter generator

## Local Development
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
