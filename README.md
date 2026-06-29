# Kshiti Upadhyay — 3D Portfolio (Next.js 14)

A fully animated, 3D portfolio website built with **Next.js 14 App Router**, **TypeScript**, **Three.js**, and **Framer Motion**.

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| 3D Graphics | Three.js |
| Animations | Framer Motion |
| Typing effect | react-type-animation |
| Scroll detection | react-intersection-observer |
| Styling | CSS Modules |

## Features

- 🌌 **Three.js 3D background** — animated particle field, wireframe shapes, grid floor, mouse parallax
- ✍️ **Typing animation** in hero cycling through roles
- 📊 **Animated proficiency bars** — triggered on scroll into view
- 🎞️ **Framer Motion** scroll-reveal animations (fade up / left / right)
- 📜 **Scroll progress bar** at top of page
- 🍔 **Responsive mobile menu** with hamburger toggle
- 🔗 **Active nav link** highlighting based on scroll position
- 🏷️ **Tech marquee strip** with all 23 technologies
- 🎨 **CSS Modules** — zero style leakage between components
- ⚡ **Next.js 14 App Router** with metadata SEO support

## Sections

1. Hero (with 3D card)
2. Tech marquee strip
3. Skills & Expertise (6 cards)
4. Technical Proficiency (animated bars)
5. Work Experience (timeline)
6. Featured Projects (6 cards)
7. Education & Certifications
8. Contact

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser
open http://localhost:3000
```

## Build for Production

```bash
npm run build
npm start
```

## Customisation

- **Colors** — edit CSS variables in `src/styles/globals.css`
- **Content** — update data arrays directly in each component (`Skills.tsx`, `Projects.tsx`, etc.)
- **Three.js** — tweak particle count, shape count, speed in `ThreeBackground.tsx`
- **LinkedIn / GitHub URLs** — update links in `Contact.tsx`

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout + metadata
│   └── page.tsx         # Main page (composes all sections)
├── components/
│   ├── ThreeBackground.tsx
│   ├── ScrollProgress.tsx
│   ├── Navbar.tsx / .module.css
│   ├── Hero.tsx / .module.css
│   ├── TechMarquee.tsx / .module.css
│   ├── Skills.tsx / .module.css
│   ├── Proficiency.tsx / .module.css
│   ├── Experience.tsx / .module.css
│   ├── Projects.tsx / .module.css
│   ├── Education.tsx / .module.css
│   ├── Contact.tsx / .module.css
│   ├── Footer.tsx / .module.css
│   ├── SectionHeader.tsx / .module.css
│   └── FadeIn.tsx
└── styles/
    └── globals.css
```
