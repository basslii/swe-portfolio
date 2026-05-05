# Nabil Bazli — Portfolio

Personal portfolio site for Nabil Bazli, Senior Full-Stack Engineer. Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, and Framer Motion.

---

## Pages

| Route | Description                                              |
| ----- | -------------------------------------------------------- |
| `/`   | Full portfolio — hero, about, featured projects, contact |

### Sections on `/`

- **Hero** — Interactive full-screen Lumina list with animated entrance
- **About** — Glassmorphism stats panel + scrolling tech marquee (TypeScript, Spring Boot, AWS, PostgreSQL, Node.js, Kubernetes)
- **Featured Projects** — Draggable cards slider showcasing 5 projects
- **Contact** — Social connect links
- **Footer** — Site footer

### Featured Projects

| Project | Category | Description |
| ------- | -------- | ----------- |
| RiskOps AI | Enterprise | AI-powered risk intelligence platform with real-time dashboards and board-ready reporting |
| Payment Gateway | FinTech | High-throughput payment service, 10k+ TPS, PCI-DSS compliant, idempotency guarantees |
| DevDash | DevTools | Developer analytics dashboard tracking quality, deployment frequency, and team velocity |
| CloudMesh | Cloud | Multi-cloud infrastructure platform with Terraform and GitOps workflows |
| Commerce Engine | Commerce | Headless e-commerce serving 2M+ DAU with real-time inventory and recommendations |

---

## Tech Stack

| Layer | Technology |
| ----- | ---------- |
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| UI | React 19, Tailwind CSS 4, shadcn/ui |
| Animation | Framer Motion |
| Charts | Recharts |
| Icons | Lucide React |
| State | Zustand |
| Styling | OKLCH colour system, glassmorphism utilities |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              — Root layout, fonts, metadata
│   └── page.tsx                — Portfolio landing page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          — Top navigation bar
│   │   ├── Header.tsx          — Dashboard header (breadcrumbs, search)
│   │   └── Sidebar.tsx         — Dashboard sidebar (Framer Motion)
│   ├── sections/               — Landing page section components
│   │   ├── hero.tsx
│   │   ├── about.tsx
│   │   ├── work.tsx
│   │   ├── process.tsx
│   │   ├── testimonials.tsx
│   │   └── contact.tsx
│   ├── charts/                 — Recharts wrappers (RiskOps showcase)
│   │   ├── RiskTrendChart.tsx
│   │   ├── CategoryDonutChart.tsx
│   │   ├── ComplianceRadarChart.tsx
│   │   └── IncidentBarChart.tsx
│   ├── shared/                 — Reusable badge + card primitives
│   └── ui/                     — shadcn/ui components + custom UI
│       ├── lumina-interactive-list.tsx   — Hero interactive list
│       ├── glassmorphism-trust-hero.tsx  — About stats + tech marquee
│       ├── cards-slider-shadcnui.tsx     — Draggable project cards
│       ├── connect-with-us.tsx           — Social links section
│       └── footer-section.tsx
├── data/                       — Mock data for RiskOps AI showcase
│   ├── risks.ts
│   ├── alerts.ts
│   ├── metrics.ts
│   ├── insights.ts
│   └── stakeholders.ts
├── models/index.ts             — TypeScript interfaces
├── services/                   — Mock async services
└── hooks/                      — useRisks, useAlerts
```

---

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Other commands

```bash
npm run build   # Production build
npm start       # Start production server
npm run lint    # Lint
```

---

## Docker

```bash
# Build image
docker build -t portfolio-new .

# Run on port 3500
docker run -p 3500:3500 portfolio-new
```

Open `http://localhost:3500`.

---

**Nabil Bazli** · Senior Full-Stack Engineer · bazlinabil100797@gmail.com