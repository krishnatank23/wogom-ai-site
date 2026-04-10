# WOGOM Website - Technical Specification
## Dark Theme Implementation

---

## Component Inventory

### shadcn/ui Components (Pre-installed)
- Button (Primary/Secondary variants)
- Card
- Dialog (for email capture modal)
- Input
- Sheet (for mobile navigation)
- Badge
- Separator

### Custom Components to Build

| Component | Purpose | Location |
|-----------|---------|----------|
| Navbar | Fixed navigation with scroll behavior | `src/components/Navbar.tsx` |
| MobileNav | Sheet-based mobile navigation | `src/components/MobileNav.tsx` |
| Footer | Site footer with links | `src/components/Footer.tsx` |
| PhoneMockup | Phone frame with screenshot | `src/components/PhoneMockup.tsx` |
| FloatingBadge | Animated metric badges | `src/components/FloatingBadge.tsx` |
| ProductCard | Three product cards | `src/components/ProductCard.tsx` |
| PillarCard | Framework pillars | `src/components/PillarCard.tsx` |
| BeforeAfter | Before/After comparison | `src/components/BeforeAfter.tsx` |
| StepCard | How it works steps | `src/components/StepCard.tsx` |
| MetricCounter | Animated count-up numbers | `src/components/MetricCounter.tsx` |
| FeatureBullet | Checkmark list items | `src/components/FeatureBullet.tsx` |
| EmailModal | Email capture form | `src/components/EmailModal.tsx` |
| ScrollReveal | Intersection observer wrapper | `src/components/ScrollReveal.tsx` |
| MagneticButton | Cursor-following button | `src/components/MagneticButton.tsx` |

### Custom Hooks

| Hook | Purpose | Location |
|------|---------|----------|
| useScrollPosition | Track scroll for navbar | `src/hooks/useScrollPosition.ts` |
| useInView | Intersection observer | `src/hooks/useInView.ts` |
| useCountUp | Animated number counting | `src/hooks/useCountUp.ts` |
| useMousePosition | Track cursor for magnetism | `src/hooks/useMousePosition.ts` |

---

## Animation Implementation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Page load sequence | Framer Motion | AnimatePresence + staggerChildren | Medium |
| Hero word-by-word reveal | Framer Motion | variants with staggerChildren: 0.06 | Medium |
| Phone float animation | CSS + Framer Motion | Infinite yoyo animation, 4s duration | Low |
| Badge bounce-in | Framer Motion | spring animation with delay | Medium |
| Navbar scroll effect | React + CSS | useScrollPosition hook, conditional classes | Low |
| Progressive reveal | Framer Motion | whileInView with viewport settings | Medium |
| Cursor magnetism | Custom hook | useMousePosition + transform calculation | High |
| Number count-up | Custom hook | useCountUp with requestAnimationFrame | Medium |
| Card hover lift | CSS/Framer Motion | whileHover with y transform and shadow | Low |
| Tag pulse | CSS | @keyframes pulse, 4s infinite | Low |
| Before/After draw-in | Framer Motion | SVG stroke-dashoffset animation | Medium |
| Step line draw | Framer Motion | pathLength animation | Medium |
| Section background fade | Framer Motion | animate backgroundColor on scroll | Medium |
| Smooth scroll | CSS | scroll-behavior: smooth | Low |
| Active nav highlight | Intersection Observer | Track section visibility | Medium |

---

## Animation Library Choices

### Primary: Framer Motion
**Rationale:**
- Native React integration
- Declarative API perfect for component-based animations
- Built-in scroll-triggered animations (whileInView)
- AnimatePresence for mount/unmount animations
- Spring physics for natural motion
- Excellent TypeScript support

**Use for:**
- All scroll-triggered reveals
- Hero entrance animations
- Card hover effects
- Number count-ups
- Page transitions

### Secondary: CSS Animations
**Rationale:**
- Better performance for simple, continuous animations
- No JS overhead for infinite loops

**Use for:**
- Phone float animation
- Tag pulse effects
- Simple hover transitions
- Background gradients

### Custom Hooks
**Rationale:**
- Reusable logic across components
- Fine-grained control over complex behaviors

**Use for:**
- Scroll position tracking
- Mouse position for magnetism
- Count-up number animation
- Intersection observation

---

## Project File Structure

```
/mnt/okcomputer/output/app/
├── public/
│   ├── images/
│   │   ├── credit-status.png
│   │   ├── buying-assistant.png
│   │   └── demand-view.png
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── ui/                    # shadcn components
│   │   ├── Navbar.tsx
│   │   ├── MobileNav.tsx
│   │   ├── Footer.tsx
│   │   ├── PhoneMockup.tsx
│   │   ├── FloatingBadge.tsx
│   │   ├── ProductCard.tsx
│   │   ├── PillarCard.tsx
│   │   ├── BeforeAfter.tsx
│   │   ├── StepCard.tsx
│   │   ├── MetricCounter.tsx
│   │   ├── FeatureBullet.tsx
│   │   ├── EmailModal.tsx
│   │   ├── ScrollReveal.tsx
│   │   └── MagneticButton.tsx
│   ├── hooks/
│   │   ├── useScrollPosition.ts
│   │   ├── useInView.ts
│   │   ├── useCountUp.ts
│   │   └── useMousePosition.ts
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── TheSystem.tsx
│   │   ├── TheShift.tsx
│   │   ├── TheFramework.tsx
│   │   ├── WhatChanges.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── ProductExperience.tsx
│   │   ├── WhyWogom.tsx
│   │   ├── Impact.tsx
│   │   └── Vision.tsx
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.ts
├── vite.config.ts
└── package.json
```

---

## Dependencies to Install

```bash
# Animation library
npm install framer-motion

# Icons
npm install lucide-react

# Utility (already included)
# clsx, tailwind-merge
```

---

## Tailwind Configuration Extensions

```javascript
// tailwind.config.ts additions
{
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#0A0A0A',
          secondary: '#141414',
          tertiary: '#1A1A1A',
          card: '#1E1E1E',
        },
        foreground: {
          DEFAULT: '#FFFFFF',
          secondary: '#A1A1AA',
          muted: '#71717A',
        },
        accent: {
          blue: '#3B82F6',
          green: '#22C55E',
          amber: '#F59E0B',
          purple: '#A78BFA',
        },
        border: {
          DEFAULT: '#27272A',
          hover: '#3F3F46',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 4s ease-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(-10px)' },
          '50%': { transform: 'translateY(10px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(1.3)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
}
```

---

## Key Implementation Notes

### 1. Scroll-Triggered Animations
Use Framer Motion's `whileInView` with `viewport={{ once: true, amount: 0.2 }}` for all section reveals.

### 2. Number Count-Up
Implement with requestAnimationFrame for smooth 60fps animation. Use easeOutQuart easing: `1 - Math.pow(1 - progress, 4)`

### 3. Cursor Magnetism
Calculate distance from cursor to button center. Apply transform based on proximity with max drift of 8px.

### 4. Phone Mockup
Create as reusable component with:
- CSS border-radius for phone frame
- Overflow hidden for screenshot
- Box-shadow for depth
- Transform rotate for tilt effect

### 5. Responsive Breakpoints
- Mobile: < 768px (single column)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (full layout)

### 6. Performance Optimizations
- Use `will-change: transform` on animated elements
- Lazy load images below fold
- Use CSS animations for simple infinite loops
- Respect `prefers-reduced-motion` media query

---

## Build Commands

```bash
# Initialize project
bash /app/.kimi/skills/webapp-building/scripts/init-webapp.sh "WOGOM"

# Install dependencies
cd /mnt/okcomputer/output/app && npm install framer-motion lucide-react

# Development
npm run dev

# Production build
npm run build

# Deploy
cd /mnt/okcomputer/output/app && npm run build 2>&1
```
