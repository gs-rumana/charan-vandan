# 🙏 Charan Vandan

**Rooted in Faith. Driven by Service.**

Charan Vandan is a verified non-profit platform connecting donors with sacred causes across India — from restoring ancient temples to feeding thousands through Annadaan Seva. This repository contains the landing page for the organisation.

## ✨ Features

- **Campaign Showcase** — Browse verified campaigns with live progress tracking
- **Donor Testimonials** — Carousel of real stories from real donors
- **Contact Form** — Reach out to donate, volunteer, or start a campaign
- **Responsive Design** — Optimised for mobile, tablet, and desktop
- **Smooth Animations** — Marquee ticker, vertical text transitions, and micro-interactions
- **SEO Optimised** — Meta descriptions, Open Graph tags, and semantic HTML

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | [React 19](https://react.dev) + [TypeScript 6](https://www.typescriptlang.org) |
| Build Tool | [Vite 8](https://vite.dev) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| UI Components | [shadcn/ui](https://ui.shadcn.com) + [Radix UI](https://www.radix-ui.com) |
| Animations | [Motion](https://motion.dev) (Framer Motion) |
| Carousel | [Embla Carousel](https://www.embla-carousel.com) |
| Icons | [Tabler Icons](https://tabler.io/icons) |
| Fonts | Figtree (body) · Tenor Sans (headings) |

## 📁 Project Structure

```
charan-vandan/
├── public/
│   ├── assets/
│   │   ├── images/          # Campaign & hero images (.webp)
│   │   └── svg/             # Logo & illustration SVGs
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── landing/         # Page sections (navbar, hero, about, etc.)
│   │   └── ui/              # Reusable UI primitives (button, card, etc.)
│   ├── lib/
│   │   └── utils.ts         # cn() utility
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles & design tokens
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) ≥ 18
- [pnpm](https://pnpm.io) ≥ 9

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Opens the app at [http://localhost:5173](http://localhost:5173).

### Build

```bash
pnpm build
```

Outputs a production bundle to `dist/`.

### Preview

```bash
pnpm preview
```

Serves the production build locally for testing.

### Lint

```bash
pnpm lint
```

## 📄 Licence

Private — All rights reserved.
