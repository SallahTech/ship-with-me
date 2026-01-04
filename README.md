# Ship With Me - Landing Page

A futuristic, minimalist landing page for a solo software consultant built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- 🎨 **Ultra-clean, futuristic design** with dark mode
- ✨ **Glassmorphism effects** and soft gradients
- 🎭 **Smooth animations** powered by Framer Motion
- 📱 **Fully responsive** design
- ⚡ **Built with Next.js 14** (App Router)
- 🎯 **ShadCN UI** components
- 🌈 **Premium SaaS aesthetic** (Apple x Vercel x Linear)

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **ShadCN UI** - Component library

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
ship-with-me/
├── app/
│   ├── globals.css      # Global styles and Tailwind directives
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main landing page
├── components/
│   └── ui/
│       └── button.tsx   # Button component
├── lib/
│   └── utils.ts         # Utility functions (cn helper)
└── public/              # Static assets
```

## Customization

### Colors & Theme

Edit `app/globals.css` to customize the color scheme. The design uses:
- Blue/Cyan gradients for primary actions
- Purple/Pink accents
- Dark background with glassmorphism

### Content

All content is in `app/page.tsx`. Update the sections:
- Hero section
- What I Do cards
- How It Works steps
- Why Me features
- Pricing tiers
- Final CTA

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy with default settings

### Other Platforms

Build the production bundle:

```bash
npm run build
```

The `out` folder will contain the static export (if configured) or use `npm start` for Node.js hosting.

## License

MIT

