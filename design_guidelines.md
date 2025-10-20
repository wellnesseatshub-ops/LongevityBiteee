# Health Supplements Website Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern health and wellness brands like Ritual, Hims, Athletic Greens, and Care/of. The design emphasizes trust, professionalism, and wellness through clean aesthetics, calming colors, and transparent product presentation.

**Core Principles:**
- Build trust through clean, professional design
- Use calming, health-focused color palette
- Emphasize product transparency with high-quality bottle imagery
- Create clear information hierarchy for health claims
- Balance scientific credibility with approachability

## Color Palette

**Light Mode:**
- Primary: 160 45% 40% (Deep teal-green for trust and health)
- Secondary: 160 40% 95% (Soft teal background)
- Accent: 35 90% 55% (Warm coral for CTAs - sparingly)
- Text: 220 15% 20% (Charcoal for readability)
- Background: 0 0% 100% (Pure white)
- Muted: 160 10% 90% (Light gray-teal)

**Dark Mode:**
- Primary: 160 50% 60% (Lighter teal for contrast)
- Secondary: 160 20% 15% (Deep teal-gray)
- Accent: 35 85% 65% (Softened coral)
- Text: 0 0% 95% (Off-white)
- Background: 220 15% 10% (Dark charcoal)
- Muted: 160 10% 25% (Dark gray-teal)

## Typography

**Font Families:**
- Headings: 'Inter', sans-serif (700 weight for H1/H2, 600 for H3/H4)
- Body: 'Inter', sans-serif (400 regular, 500 medium)
- Accent/Labels: 'Inter', sans-serif (600 semi-bold, uppercase for categories)

**Scale:**
- H1: text-5xl (hero headlines)
- H2: text-4xl (section headers)
- H3: text-2xl (product names)
- H4: text-xl (subsections)
- Body: text-base
- Small: text-sm (disclaimers, metadata)

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Tight spacing: p-2, gap-4
- Standard: p-6, gap-8, py-12
- Generous: p-12, py-20, gap-16

**Container Strategy:**
- Max-width: max-w-7xl for main content
- Section padding: px-6 md:px-8 lg:px-12
- Vertical rhythm: py-12 md:py-16 lg:py-24 between major sections

## Component Library

**Navigation:**
- Fixed header with logo, product category links, and CTA button
- Mobile: Hamburger menu with slide-in drawer
- Subtle border-b or shadow for depth

**Home Page Layout:**
- Hero: Full-width banner with headline and primary CTA
- Product Grid: 3 columns (lg) / 2 columns (md) / 1 column (mobile)
- Each product card: Category badge, product name, tagline, image, Learn More button

**Product Cards (Home):**
- Two-column layout: Left column (60%) contains category badge, product name, tagline, key benefit; Right column (40%) contains product bottle image
- Card background: subtle gradient or solid with border
- Hover state: subtle elevation (shadow-lg)
- "Learn More" button in outline variant

**Product Detail Pages:**
- Hero section with product name and large bottle image
- Two-column layout: Left (product info, benefits list, ingredients) / Right (bottle image, trust badges)
- Benefits presented as list with check icons
- Prominent "Order Now" CTA button
- Scientific backing section with subtle background
- FAQ accordion at bottom

**Buttons:**
- Primary CTA: bg-accent with white text, rounded-lg, px-8 py-3
- Secondary: variant="outline" with border-primary
- On images: Buttons with backdrop-blur-md background

**Trust Elements:**
- Badge row: "Doctor Formulated", "Natural Ingredients", "Science-Backed" with icons
- Minimal, clean iconography from Heroicons
- Subtle borders or backgrounds to group trust elements

**Footer:**
- Three columns: Company info, Product categories, Legal/Contact
- Newsletter signup with inline form
- Social media icons
- Disclaimer text in small, muted color

## Images

**Product Bottles:**
- High-quality, consistent product bottle mockups for all 9 products
- White or transparent backgrounds for clean presentation
- Bottle images on home page cards (right column, 40% width)
- Large bottle images on product pages (hero and right sidebar)
- Consistent lighting and angle across all bottles

**Hero Section:**
- Large background image showing healthy lifestyle, wellness concept, or abstract health patterns
- Subtle gradient overlay for text readability
- Image should evoke trust, vitality, and natural health

**Category Icons:**
- Small icons for each health category (weight loss, brain, heart, etc.)
- Used in category badges on product cards
- Heroicons or similar, primary color

**Placement:**
- Home hero: Full-width background image with overlay
- Home product cards: Bottle image in right column of two-column layout
- Product pages: Large bottle image in hero, repeated in sticky sidebar
- About/trust sections: Lifestyle imagery showing active, healthy people

## Animations

Use very sparingly:
- Subtle fade-in on scroll for product cards (optional)
- Smooth page transitions
- Hover states: scale(1.02) on cards, shadow elevation
- No distracting parallax or complex animations

## Accessibility & Responsiveness

- Maintain WCAG AA contrast ratios (especially with teal colors)
- All buttons and links have clear focus states
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Mobile: Single column layouts, larger touch targets (min 44px)
- Tablet: Two-column grids
- Desktop: Three-column grids, sidebar layouts on product pages