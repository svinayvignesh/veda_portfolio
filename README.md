# Vedanti Bhat Portfolio

A premium, Apple-level interior designer portfolio website built with Next.js, featuring smooth scroll storytelling, tasteful interactive 3D elements, and an editorial layout.

## Features

- **Modern Tech Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Smooth Scrolling**: Lenis for buttery-smooth scroll experience
- **Advanced Animations**: GSAP + ScrollTrigger for pinned sections and scrubbed animations
- **3D Elements**: React Three Fiber for interactive 3D scenes (with reduced motion fallbacks)
- **Premium Design**: Custom component library, editorial typography, restrained color palette
- **Full Accessibility**: Keyboard navigation, focus styles, prefers-reduced-motion support
- **Performance Optimized**: Code splitting, lazy loading, Next.js Image optimization

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Ensure project images are in the correct location:
   - Place all project images in `/public/Projects/` following this structure:
   ```
   public/
     Projects/
       Workplace/
         Ankura/
           a.png
           b.png
           ...
         Oxane/
           ...
       Commercial/
         ...
       Residential/
         ...
   ```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
veda_portfolio/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Introduction/Landing page
│   ├── portfolio/         # Portfolio routes
│   ├── contact/           # Contact page
│   └── layout.tsx          # Root layout
├── components/            # Custom React components
│   ├── 3d/                # 3D scene components
│   └── providers/         # Context providers
├── content/               # Content JSON files
│   ├── site.json          # Global site content
│   └── projects.json      # Project metadata
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
└── public/                # Static assets
    └── Projects/          # Project images
```

## Adding Projects

To add a new project:

1. **Add images**: Place project images in `/public/Projects/[Category]/[ProjectName]/`

2. **Update content**: Edit `/content/projects.json`:
```json
{
  "slug": "project-slug",
  "title": "Project Name",
  "type": "Workplace Design",
  "location": "City, State",
  "area": "5000 sqft.",
  "images": [
    "image1.png",
    "image2.png",
    ...
  ]
}
```

3. The project will automatically appear on the category page and be accessible via `/portfolio/[category]/[project-slug]`

## Image Requirements

- **Format**: PNG, JPG, or WebP
- **Naming**: Use consistent naming (e.g., `a.png`, `b.png` or `01.png`, `02.png`)
- **Optimization**: Next.js Image component automatically optimizes images
- **Sizes**: Recommended minimum 1920px width for full-screen gallery images

## Performance & Accessibility

### Reduced Motion

The site respects `prefers-reduced-motion`:
- Disables heavy animations
- Replaces 3D scenes with static SVG fallbacks
- Maintains smooth but minimal transitions

### Keyboard Navigation

- Full keyboard navigation support
- Visible focus indicators
- Semantic HTML structure

### Performance Optimizations

- 3D scenes are lazy-loaded
- GSAP modules are code-split
- Images use Next.js Image optimization
- Fonts are optimized with `next/font`

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette:
```typescript
colors: {
  base: { DEFAULT: '#FAF9F6', dark: '#1A1A1A' },
  text: { DEFAULT: '#2C2C2C', light: '#6B6B6B' },
  accent: { DEFAULT: '#8B7355', light: '#A68B6F' },
}
```

### Typography

Fonts are configured in `app/layout.tsx`. To change fonts:
1. Import new fonts from `next/font/google`
2. Update the `--font-grotesk` and `--font-serif` CSS variables

### 3D Scenes

3D components are in `/components/3d/`:
- `ArchitecturalScene.tsx`: Landing page 3D scene
- `MaterialCube.tsx`: Portfolio page interactive cube

## Building for Production

```bash
npm run build
npm start
```

## Notes

- **Commercial & Residential**: Currently empty (as per requirements). Add projects following the same structure as Workplace projects.
- **CV Download**: Update the CV link in `/app/page.tsx` and `/app/contact/page.tsx` to point to your actual CV file.
- **Email**: Update the email address in `/app/contact/page.tsx`.

## Tech Stack Details

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS
- **GSAP**: Animation library
- **Lenis**: Smooth scroll
- **React Three Fiber**: 3D rendering
- **Three.js**: 3D graphics library

## License
## Temp
© 2035 by Vedanti Bhat. All rights reserved.

