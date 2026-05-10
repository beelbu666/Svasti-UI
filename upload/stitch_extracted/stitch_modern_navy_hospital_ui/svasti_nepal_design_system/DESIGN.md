---
name: Svasti Nepal Design System
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#43474f'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#747781'
  outline-variant: '#c4c6d1'
  surface-tint: '#3e5e95'
  primary: '#00193c'
  on-primary: '#ffffff'
  primary-container: '#002d62'
  on-primary-container: '#7796d1'
  inverse-primary: '#abc7ff'
  secondary: '#b60e3d'
  on-secondary: '#ffffff'
  secondary-container: '#da3054'
  on-secondary-container: '#fffbff'
  tertiary: '#091a2d'
  on-tertiary: '#ffffff'
  tertiary-container: '#1f2f43'
  on-tertiary-container: '#8797af'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#abc7ff'
  on-primary-fixed: '#001b3f'
  on-primary-fixed-variant: '#24467c'
  secondary-fixed: '#ffdadb'
  secondary-fixed-dim: '#ffb2b8'
  on-secondary-fixed: '#40000f'
  on-secondary-fixed-variant: '#91002d'
  tertiary-fixed: '#d3e4fe'
  tertiary-fixed-dim: '#b7c8e1'
  on-tertiary-fixed: '#0b1c30'
  on-tertiary-fixed-variant: '#38485d'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  max-width: 1280px
---

## Brand & Style

The design system is anchored in the principles of reliability, clinical expertise, and compassionate care. It adopts a **Corporate Modern** style with a strong lean toward **Minimalism** to ensure that critical healthcare information is processed with minimal cognitive load. 

The visual narrative prioritizes clarity and calm. By utilizing generous white space and a structured card-based architecture, the interface guides users through complex medical data or appointment flows without inducing anxiety. The aesthetic is professional and institutional yet softened by rounded geometries and subtle depth, evoking a sense of safety and accessibility for patients and medical professionals alike.

## Colors

The palette is designed for high trust and legibility. 
- **Primary:** A deep, authoritative Navy (#002D62) serves as the foundation for headers, primary actions, and brand reinforcement.
- **Secondary/Accent:** A vibrant Rose-Red (#FF4D6D) is used sparingly for critical alerts, emergency calls-to-action, or health-vital indicators.
- **Neutral/Background:** A pristine Off-White (#F8FAFC) is used for the primary canvas to maintain a "clinical-clean" environment.
- **Supporting:** Slate Gray (#64748B) provides soft contrast for secondary metadata and descriptive text, ensuring it doesn't compete with primary instructions.

## Typography

This design system utilizes **Inter** for its exceptional legibility in digital health interfaces, particularly for numerical data and small-scale labels. 

The typographic hierarchy is strictly enforced to distinguish between medical categories and patient data. Headlines use a semi-bold weight to establish clear section breaks, while body text maintains a generous line height (1.5x or greater) to assist elderly users or those with visual impairments. Letter spacing is slightly tightened on large displays for a premium feel and slightly loosened on small labels for clarity.

## Layout & Spacing

The design system employs a **Fixed Grid** on desktop and a **Fluid Grid** on mobile. 
- **Desktop:** 12-column grid with a maximum content width of 1280px. Gutters are fixed at 24px to ensure breathing room between data-heavy cards.
- **Mobile:** 4-column grid with 16px side margins.
- **Rhythm:** An 8px linear scale governs all padding and margins. Vertical rhythm is emphasized; spacing between unrelated sections (e.g., "Find a Doctor" vs. "Your Records") should use the `xl` token (64px) to provide a clear mental reset for the user.

## Elevation & Depth

To maintain a high-trust, professional environment, this design system avoids heavy gradients and instead uses **Ambient Shadows** and **Tonal Layers**.

- **Level 0 (Base):** Neutral background (#F8FAFC).
- **Level 1 (Cards):** Pure white (#FFFFFF) surfaces with a very soft, diffused shadow (0px 4px 20px rgba(0, 33, 71, 0.05)). This subtle tinting of the shadow with the Primary Navy color creates a cohesive, high-end feel.
- **Level 2 (Dropdowns/Modals):** Increased shadow spread (0px 8px 30px rgba(0, 33, 71, 0.10)) to indicate temporary interaction and focus.
- **Outlines:** In high-density data tables, 1px low-contrast borders (#E2E8F0) are preferred over shadows to maximize space.

## Shapes

The shape language is consistently **Rounded**, reflecting the "Compassionate" aspect of the brand personality. 

- **Cards & Large Containers:** Use a 1rem (16px) corner radius to soften the interface.
- **Buttons & Inputs:** Use a 0.5rem (8px) corner radius to maintain a professional, sturdy appearance.
- **Interactive Elements:** Active states should never use sharp corners. The use of circles is reserved for avatars and status indicators (e.g., "Online" or "Available").

## Components

- **Buttons:** Primary buttons are solid Deep Navy with white text. Secondary buttons use a Slate Gray outline. Ghost buttons are reserved for tertiary actions like "Cancel" or "View Less."
- **Cards:** The primary vehicle for content. Every card must have a 16px border radius, a white background, and a Level 1 shadow.
- **Input Fields:** Use a 1px border (#CBD5E1). On focus, the border transitions to Deep Navy with a soft 2px outer glow.
- **Chips:** Used for medical tags (e.g., "Cardiology," "Pediatrics"). These use a light tint of the Primary color with Deep Navy text.
- **Lists:** Patient lists or history records should use a clean divider-less style with ample vertical padding (16px) and a subtle hover state background change (#F1F5F9).
- **Healthcare Specifics:** 
    - **Status Badges:** Use "Success" (Green), "Warning" (Amber), and "Critical" (Secondary Red) with high-contrast text for immediate recognition.
    - **Appointment Slots:** Interactive grid of rounded outline buttons that fill with Primary Navy upon selection.