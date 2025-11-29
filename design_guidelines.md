# Design Guidelines: Beasley's Lounge & Grill

## Design Approach
**Reference-Based**: Drawing inspiration from modern hospitality sites (Airbnb's warmth, contemporary restaurant portfolios) with Indian-inspired accents that reflect the unique fusion concept. The design should feel inviting, appetizing, and sophisticated while showcasing the cozy lounge atmosphere.

## Typography
- **Primary Font**: 'Playfair Display' (serif) - elegant headlines for menu items and hero text
- **Secondary Font**: 'Inter' - body text, navigation, descriptions
- **Hierarchy**: 
  - Hero headlines: text-5xl to text-7xl, font-bold
  - Section headers: text-3xl to text-4xl, font-semibold
  - Menu item names: text-xl, font-medium
  - Body text: text-base to text-lg, regular weight
  - Price tags: text-lg, font-semibold

## Layout System
**Spacing primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Component spacing: gap-8 or gap-12 for grids
- Content containers: max-w-7xl for full sections, max-w-4xl for text-heavy content

## Core Components

### Hero Section (Full viewport height)
- Large hero image showing lounge interior or signature dish
- Centered overlay with restaurant name, tagline ("Where Indian Spices Meet Classic Comfort")
- Primary CTA button with blurred background ("View Menu" + "Reserve a Table")
- Subtle trust indicator: "Family-owned since [year]" or award badges

### Menu Section
- Tabbed navigation for categories: "Indian Specialties", "Bar Favorites", "Appetizers", "Drinks"
- Grid layout: 2-column on desktop (lg:grid-cols-2), single column mobile
- Menu cards with: dish image (if available), name, description, price, dietary icons
- Filter options: vegetarian, spicy level, gluten-free

### Photo Gallery
- Masonry grid layout (3 columns desktop, 2 tablet, 1 mobile)
- Mix of food close-ups and lounge ambiance shots
- Lightbox interaction for full-screen viewing
- Categories: "Our Dishes", "The Lounge", "Special Events"

### About Section
- 2-column layout: Story text + owner/chef photo
- Highlight the fusion concept and cozy atmosphere promise
- Include chef's signature or personal touch element

### Location & Contact
- 2-column: Interactive map embed + contact form/details
- Hours prominently displayed with visual calendar icons
- Quick contact methods: phone (click-to-call), email, social media links
- Reservation CTA button

### Footer
- 3-column layout: Quick links, Hours recap, Newsletter signup
- Social media icons
- Address and contact condensed view

## Component Library

**Navigation**
- Sticky header with logo left, menu items center, "Reserve" button right
- Mobile: Hamburger menu with slide-out panel

**Buttons**
- Primary: Rounded (rounded-lg), substantial padding (px-8 py-3)
- Hero CTAs: Blurred background treatment for buttons over images
- Secondary: Outlined style for less critical actions

**Cards**
- Menu items: Rounded corners (rounded-xl), subtle shadow, hover lift effect
- Soft borders, generous padding (p-6)

**Forms**
- Contact/Reservation: Single-column, generous input spacing (space-y-6)
- Labels above inputs, helpful placeholder text
- Validation states with clear error messaging

## Images
**Large hero image**: Yes - full-width, high-quality photo of lounge interior with warm lighting and dining setup, or a beautifully plated signature dish

**Additional images**:
- Menu items: Professional food photography for signature dishes (at least 6-8 hero dishes)
- Gallery: 12-15 images mixing food presentation, lounge seating areas, bar setup, happy diners
- About section: Authentic photo of owner/chef or kitchen in action
- Use warm, appetizing photography with natural lighting

## Animations
Minimal and purposeful:
- Smooth scroll behavior for anchor links
- Subtle hover lifts on menu cards (transform: translateY(-4px))
- Fade-in on scroll for section reveals (use Intersection Observer)
- No distracting auto-playing elements

## Accessibility
- Semantic HTML throughout (nav, main, section, article)
- ARIA labels for interactive menu tabs and filters
- Keyboard navigation support for all interactive elements
- Alt text for all food and atmosphere images
- Sufficient contrast ratios (4.5:1 minimum for body text)
- Focus indicators visible on all interactive elements