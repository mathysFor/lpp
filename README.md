# Le Petit Producteur - Landing Page

A premium, minimalist landing page for Le Petit Producteur, showcasing curated audio and video playlists for commercial spaces.

## Tech Stack

- **Next.js 14+** (App Router)
- **React 18**
- **Tailwind CSS**
- **JavaScript** (no TypeScript)

## Design Philosophy

- **Premium & Crafted**: Material-inspired design with glass effects, leather tones, and chrome accents
- **Minimal & Clean**: Generous whitespace, strong typography hierarchy
- **Brand Colors**: Brown/leather tones, lime green accents, warm off-white backgrounds
- **Smooth Interactions**: Subtle scroll animations using Intersection Observer

## Project Structure

```
lpp/
├── app/
│   ├── layout.js      # Root layout with font loading (Inter + Playfair Display)
│   ├── page.js        # Main landing page (Hero + Experience sections)
│   └── globals.css    # Tailwind imports + custom utility classes
├── public/
│   └── images/        # Lynx logo assets
├── tailwind.config.js # Custom brand colors and fonts
├── postcss.config.js  # PostCSS configuration
└── package.json       # Dependencies
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the landing page.

### 3. Build for Production

```bash
npm run build
npm start
```

## Features

### Section 1: Hero
- Lynx logo (brown leather version) as hero anchor
- Brand name: "Le Petit Producteur" in premium serif
- Value proposition in French
- Primary CTA button: "Découvrir"
- Fade-in animation on mount

### Section 2: Experience / Promise
- Headline about curation experience
- 3 poetic statements (not bullet points)
- Abstract playlist representation with 4 cards
- Scroll-triggered fade-in animations
- Material transition with gradient background

## Design Notes

- **Typography**: Inter (sans-serif) for body, Playfair Display (serif) for brand
- **Colors**: Custom brown palette, lime green accents, warm backgrounds
- **Effects**: Glass/blur effects, soft material shadows, smooth transitions
- **Animations**: Intersection Observer for scroll-triggered fade-ins
- **Responsive**: Mobile-first, scales beautifully on all devices

## Assets

Logo assets are located in `public/images/`:
- `lynx-brown.png` - Brown leather version (used in hero)
- `lynx-minimalist.png` - Minimalist glass version
- `lynx-lime.png` - Lime green version

# lpp
