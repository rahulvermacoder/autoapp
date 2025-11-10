# Design Guidelines: Social Media Graphics Automation Tool

## Design Approach
**Reference-Based Approach** inspired by Canva's approachable design tool aesthetic combined with Figma's clean professionalism. The design prioritizes visual clarity, intuitive workflows, and showcasing beautiful template examples to inspire non-designers.

## Core Design Principles
1. **Visual-First**: Let templates and examples sell the product
2. **Guided Simplicity**: Clear paths for users without design experience
3. **Instant Preview**: Show results in real-time as users edit
4. **Professional Polish**: Elevate small business brands with quality

## Typography System
**Primary Font**: Inter (Google Fonts) - Clean, modern, highly readable
**Display Font**: Plus Jakarta Sans (Google Fonts) - Friendly, approachable for headlines

**Hierarchy**:
- Hero Headline: text-5xl md:text-6xl font-bold (Plus Jakarta Sans)
- Section Headers: text-3xl md:text-4xl font-bold
- Subsections: text-xl md:text-2xl font-semibold
- Body: text-base md:text-lg (Inter)
- UI Labels: text-sm font-medium
- Captions: text-xs

## Layout System
**Spacing Units**: Use Tailwind units of 3, 4, 6, 8, 12, 16 for consistent rhythm (e.g., p-4, gap-6, h-12, mb-16)

**Container Strategy**:
- Full-width hero with max-w-7xl inner content
- Dashboard/Editor: Full viewport layout with fixed sidebars
- Content sections: max-w-6xl
- Template cards: Consistent aspect ratios (1:1 for Instagram, 16:9 for Facebook, 9:16 for Stories)

## Component Library

### Landing Page Components

**Hero Section** (80vh):
- Large headline emphasizing "No design skills needed"
- Animated preview carousel showing before/after transformations
- Primary CTA: "Start Creating Free" with secondary "See Templates"
- Social proof: "Join 50,000+ small businesses" with trust indicators

**Template Showcase Section**:
- Masonry grid layout (2 columns mobile, 3-4 desktop) displaying diverse template previews
- Filter tabs: All / Instagram / Facebook / LinkedIn / Twitter
- Hover effect: Template lifts with preview of customization options
- Each card shows platform icon badge

**Features Grid** (3 columns desktop, 1 mobile):
- Icon + title + description format
- Features: AI Text Generation, Drag & Drop Editor, Brand Kit, One-Click Export, Multi-Platform Sizing, Template Library
- Icons: Use Heroicons (outline style)

**How It Works** (3-step process):
- Numbered steps with visual examples
- Step 1: Choose Template, Step 2: Customize Content, Step 3: Export & Share
- Screenshot mockups showing the actual interface

**Pricing Section** (if applicable):
- 2-3 column pricing cards with featured plan highlighted
- Clear feature lists with checkmarks
- Generous padding between plans

**CTA Section**:
- Full-width gradient background
- Large centered headline with supporting text
- Primary action button
- Feature badges below (e.g., "No credit card required", "Cancel anytime")

### Editor/Dashboard Interface

**Main Layout Structure**:
- Left Sidebar (w-64): Template browser with categories
- Center Canvas (flex-1): Live editing area with guides and rulers
- Right Panel (w-80): Property controls and customization options
- Top Navigation Bar (h-16): Logo, save/export controls, user menu

**Template Browser** (Left Sidebar):
- Search input at top
- Category accordion: Social Platforms, Industries, Occasions
- Template thumbnails in scrollable list
- Active template highlighted with accent border

**Canvas Area**:
- Centered artboard with platform dimensions displayed
- Subtle grid overlay when dragging elements
- Zoom controls in bottom-right corner
- Element selection handles with resize corners

**Property Panel** (Right Sidebar):
- Tabbed interface: Text / Images / Colors / Layouts
- Text section: Font selector dropdown, size slider, alignment buttons
- Color picker with brand color swatches
- Quick actions: Add Text, Upload Image, Add Shape buttons

**Top Navigation**:
- Logo left-aligned
- Center: Project name (editable)
- Right: Preview button, Export dropdown (Select size → Download), Profile avatar

**Export Modal**:
- Platform selection with size previews (Instagram Post 1080x1080, Story 1080x1920, etc.)
- Format options: PNG, JPG
- Download button prominent
- Option to export all sizes at once

### Supporting Components

**Template Card**:
- Image preview with aspect ratio preserved
- Platform badge overlay (top-left)
- Hover: "Use Template" button overlay with blur backdrop
- Category tag (bottom)

**Brand Kit Section**:
- Upload logo area with drag-and-drop zone
- Color palette editor (5-6 color swatches)
- Font pairing suggestions
- Save brand kit button

**AI Text Generator Panel**:
- Prompt input: "What's your post about?"
- Tone selector: Professional / Casual / Playful / Urgent
- Generate button
- Results display with copy-to-clipboard option

**Navigation Menu**:
- Links: Dashboard, Templates, My Designs, Brand Kit
- Each with icon from Heroicons
- Active state: accent background with rounded edges

## Animations
**Minimal, purposeful animations only**:
- Template cards: Subtle lift on hover (transform: translateY(-4px))
- Button interactions: Gentle scale on press
- Modal/panel entrances: Smooth slide-in (200ms)
- Canvas element dragging: Real-time position updates
- NO scroll animations or parallax effects

## Images
**Hero Section**: Large, high-quality image showing diverse small business owners happily using the tool on laptops/tablets. Authentic, relatable photography with warm, natural lighting. Image should occupy 50% of hero, opposite the headline.

**Template Showcase**: Use actual template screenshots - vibrant, professional social media posts for various industries (restaurant, fitness, real estate, e-commerce). Each template should look publication-ready.

**How It Works**: Interface screenshots showing the actual editor in use, with realistic content being customized.

**Success Stories** (if included): Small business owner headshots with their created graphics displayed alongside.

## Accessibility Standards
- Minimum contrast ratio 4.5:1 for body text
- All interactive elements keyboard navigable
- Focus states visible on all controls
- Form inputs with clear labels
- Alt text for all template preview images
- ARIA labels for icon-only buttons

This design creates an inviting, capability-showcasing experience that removes intimidation from graphic design while delivering professional results for small business owners.