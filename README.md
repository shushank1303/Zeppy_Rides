# Zeppy Rides — Landing Page

A modern, responsive marketing site for **Zeppy Rides**, a women-led bike taxi platform made for women, by women.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # Production build
npm run start   # Start production server
```

## Project Structure

```
zeppy_rides_web/
├── public/
│   └── logo.png                 # Brand logo (rider illustration)
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout, fonts, metadata
│   │   ├── page.tsx             # Landing page composition
│   │   └── globals.css          # Theme, gradients, utilities
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx       # Sticky glass navbar
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── Stats.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── Safety.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   └── Download.tsx     # CTA / app download
│   │   └── ui/
│   │       ├── Button.tsx
│   │       └── SectionHeading.tsx
│   └── lib/
│       ├── constants.ts         # Copy, nav links, content data
│       └── animations.ts        # Framer Motion variants
├── package.json
└── README.md
```

## Design

| Token        | Value     |
| ------------ | --------- |
| Purple       | `#7C3AED` |
| Lavender     | `#C4B5FD` |
| Soft black   | `#111827` |
| Heading font | Poppins   |
| Body font    | Inter     |

## Sections

1. **Hero** — Headline, CTAs, floating logo animation
2. **Features** — Six benefit cards
3. **Stats** — Social proof metrics
4. **How It Works** — Three-step flow
5. **Safety** — Trust & verification highlights
6. **Testimonials** — Rider & captain stories
7. **Download** — App store CTA gradient block

## License

Private — Zeppy Rides.
