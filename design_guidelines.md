# BumbleBee CeeS Trading Robot - Design Guidelines

## Design Approach: Futuristic Tech Reference
Drawing inspiration from cutting-edge fintech and trading platforms like Robinhood, Binance, and crypto dashboards, combined with cyberpunk aesthetics for the futuristic feel.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background: Pure black (#000000) for maximum contrast
- Primary Gold: 45 100% 50% (vibrant gold)
- Accent Yellow: 55 100% 60% (electric yellow)
- Surface: 0 0% 8% (near-black cards/containers)
- Border Glow: 45 100% 50% at 20% opacity
- Text Primary: 45 100% 95% (warm white)
- Text Secondary: 45 20% 70% (muted gold)

### B. Typography
- **Headlines**: Orbitron or Rajdhani (futuristic, tech-focused)
- **Body**: Inter or Space Grotesk (clean, readable)
- **Accents**: Electrolize for data/numbers (digital display aesthetic)
- Sizes: 3xl-6xl for hero, xl-2xl for sections, base-lg for body

### C. Layout System
Single-page vertical scroll using Tailwind spacing: **4, 8, 12, 16, 20, 24** units
- Section padding: py-20 to py-32
- Container: max-w-7xl with px-4
- Responsive gaps: gap-8 to gap-16

### D. Component Library

**Navigation (Sticky):**
- Transparent background with backdrop blur
- Gold/yellow logo with glow effect
- Smooth scroll anchor links
- CTA button with gold border and glow

**Hero Section:**
- Full viewport (h-screen) with provided chart image as dimmed background (opacity-20)
- Centered content with bold BumbleBee CeeS branding
- Glowing title with gold text-shadow effect
- Animated gradient subtitle
- Dual CTAs: solid gold primary + outline secondary with blur backdrop

**Product Cards (Mobile & Laptop Bots):**
- Dark surface cards (bg-zinc-900) with gold border-l-4
- Hover: scale transform with enhanced gold glow
- Icon badges with glowing effects
- Feature bullet points with checkmark icons
- Distinctive product illustrations/icons

**Pricing Section:**
- Side-by-side comparison cards (2-column grid lg)
- Gold highlighted "popular" badge with pulse animation
- Large price typography with currency symbol
- Feature list with gold bullet points
- "Get Started" buttons with gradient gold background and hover lift

**Features Grid:**
- 3-column layout (stacks to 1 on mobile)
- Hexagonal or geometric icon containers with gold borders
- Glowing icon effects on hover
- Short headlines with descriptive text

**Performance/Stats Section:**
- Large animated counter numbers in gold
- Background grid pattern with subtle gold lines
- Metrics cards with data visualization hints

**How It Works:**
- Numbered step cards with connecting lines
- Gold accent numbers in circles
- Process flow visualization
- Animated reveal on scroll

**Testimonials/Trust:**
- Dark cards with gold quotation marks
- User avatars with gold ring borders
- Star ratings in gold
- Company logos in grayscale with gold on hover

**Footer:**
- Multi-column layout with sitemap
- Newsletter signup with gold input borders
- Social icons with gold hover states
- Legal links and copyright in muted gold

### E. Visual Effects
- **Glow Effects**: box-shadow with gold at 20-30% opacity for cards, buttons, borders
- **Grid Background**: Subtle gold grid lines (1px, opacity-5) on black sections
- **Scanlines**: Thin horizontal lines animating across sections for tech feel
- **Particle Effects**: Minimal floating geometric shapes in gold
- **Animations**: Smooth fade-up on scroll, subtle pulse on CTAs, avoid excessive motion

## Images
- **Hero Background**: User's provided chart image (chart-image_1760100189197.png) displayed as full-width dimmed background (opacity-20 to opacity-30) covering entire hero section
- **Product Icons**: Use robot/bot illustrations with futuristic geometric styling in gold/yellow
- **Feature Icons**: From Heroicons or Font Awesome in gold color

## Accessibility
- Maintain WCAG AA contrast ratios (gold/yellow on black meets this)
- Focus states with gold outline ring
- Reduced motion respected for animations
- Semantic HTML structure with proper headings

## Key Principles
1. **High Contrast**: Leverage pure black + bright gold for dramatic futuristic impact
2. **Geometric Precision**: Sharp angles, hexagons, clean lines throughout
3. **Glowing Accents**: Strategic use of glow effects for depth without overuse
4. **Data-Driven Feel**: Typography and layout that evoke trading terminals
5. **Single-Page Flow**: Seamless vertical journey with clear section transitions
6. **Mobile-First**: All sections fully responsive, stacking gracefully