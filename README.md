# Pet Clinic - Marketing Website

A modern, production-ready marketing website for a veterinary clinic built with Vite, React 18, TypeScript, and Tailwind CSS.

## 🎨 Design System

**Aesthetic:** Warm professional minimalism with editorial typography. Clean, trustworthy, human-centered design inspired by modern medical practices.

**Color Palette:**
- Primary (Navy): `#1E3A5F` - headings, trust anchor
- Secondary (Slate Blue): `#2C5F7C` - supporting elements
- Accent (Terracotta): `#C97854` - CTAs, highlights
- Background (Warm Cream): `#FAF8F5` - main background
- Surface (White): `#FFFFFF` - cards, alternating sections
- Text: `#1A1A1A` - body text
- Text Muted: `#6B6B6B` - captions, meta

**Typography:**
- Headings: Cormorant Garamond (elegant serif)
- Body: Inter (highly readable sans-serif)

## 🚀 Features

- ⚡️ **Lightning Fast** - Built with Vite for optimal performance
- 🎯 **Single-Page SPA** - Smooth scroll navigation between sections
- 📱 **Fully Responsive** - Mobile-first design with polished mobile menu
- ♿️ **Accessible** - Semantic HTML, proper ARIA labels, keyboard navigation
- 🎨 **Scroll Animations** - Intersection Observer-based reveal animations
- 💅 **Premium Design** - Professional aesthetic with asymmetric layouts
- 🔧 **Type-Safe** - Full TypeScript implementation
- 📦 **Zero Dependencies** - Only uses included packages (React, Tailwind, Lucide)

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components for each section
│   ├── Header.tsx      # Sticky navigation with mobile menu
│   ├── HeroSection.tsx # Hero with asymmetric split layout
│   ├── ServicesSection.tsx # 6-card service grid
│   ├── WhyChooseSection.tsx # Credentials + testimonials
│   ├── AppointmentProcess.tsx # 3-step visual walkthrough
│   ├── UrgentCareNotice.tsx # Highlighted urgent care info
│   ├── ContactSection.tsx # Contact form + info sidebar
│   ├── Footer.tsx      # Full footer with links and hours
│   └── index.ts        # Component exports
├── lib/
│   └── siteContent.ts  # All site copy and data (typed)
├── App.tsx             # Main app component composition
├── main.tsx            # Application entry point
└── index.css           # Global styles with design tokens
```

## 🎨 Customization

### Content

All site content is centralized in `src/lib/siteContent.ts`. Update this file to customize:
- Copy for all sections
- Contact information
- Service offerings
- Testimonials
- Navigation links
- Footer content

### Styling

Design tokens are defined in two places:
1. `src/index.css` - CSS custom properties
2. `tailwind.config.js` - Tailwind theme extension

Both use the same color values for consistency.

### Images

Update image URLs in `src/lib/siteContent.ts`:
- Hero image
- Use Unsplash or your own CDN URLs
- Format: `https://images.unsplash.com/photo-...?auto=format&fit=crop&w=1600&q=80`

## 🌟 Key Sections

1. **Header** - Sticky nav with scroll-triggered background
2. **Hero** - Trust-building headline with prominent CTAs
3. **Services** - 6-card grid of veterinary offerings
4. **Why Choose Us** - Split layout with credentials and testimonials
5. **Appointment Process** - 3-step visual guide
6. **Urgent Care Notice** - Highlighted emergency contact info
7. **Contact** - Form with contact details and map
8. **Footer** - Comprehensive site navigation and info

## 📱 Mobile Features

- Hamburger menu with fullscreen overlay
- Touch-friendly tap targets
- Optimized typography for mobile screens
- Collapsed navigation in sticky header
- Responsive grid layouts

## ♿️ Accessibility

- Semantic HTML5 elements
- Proper heading hierarchy
- ARIA labels on icon-only buttons
- Keyboard navigation support
- Focus visible states
- Sufficient color contrast (WCAG AA)
- Reduced motion support

## 🚀 Deployment

This site is ready to deploy to Vercel, Netlify, or any static hosting:

```bash
npm run build
# Upload the dist/ folder
```

### Vercel
```bash
vercel
```

### Netlify
```bash
netlify deploy --prod --dir=dist
```

## 🔧 Technologies

- **Vite** - Build tool and dev server
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library

## 📄 License

MIT License - feel free to use for your projects.

---

**Built with care for Pet Clinic** 🐾
