# NEXUS-7 Design System

## Brand & Style
The brand personality is a synthesis of clinical precision and dystopian edge—a premium transhumanist aesthetic that feels both high-tech and slightly menacing. It targets an elite user base navigating a post-human world where technology is an extension of biology.

The visual style is **Cyber-Minimalism** infused with **Glassmorphism**. It utilizes deep, void-like blacks and tactical surfaces to create a sense of infinite depth. High-contrast neon accents serve as bio-luminescent signals against a cold, sterile environment. Layouts should feel like a high-end neural interface: functional, data-dense, yet undeniably luxurious.

## Colors
The palette is rooted in the "Void" (`#050A0E`), providing a limitless backdrop for data.
- **Primary (Cyan):** Used for interactive states, neural links, and active data streams.
- **Secondary (Green):** Reserved for system health, biometric success, and "optimized" states.
- **Tertiary (Red):** Critical alerts, biological rejection warnings, and system overrides.
- **Surfaces:** Utilize the "Deep Navy" (`#0D1B2A`) for containers, layered with varying levels of transparency to create a glass-like hierarchy.
- **Glows:** Primary and Secondary colors should be used as subtle outer glows (box-shadow) for high-priority interactive elements to simulate neon emission.

### Color Tokens
- `background`: `#061423`
- `on-background`: `#d6e4f9`
- `surface`: `#061423`
- `on-surface`: `#d6e4f9`
- `surface-variant`: `#283646`
- `on-surface-variant`: `#b9caca`
- `primary`: `#e9feff`
- `on-primary`: `#003739`
- `primary-container`: `#00f5ff`
- `on-primary-container`: `#006c71`
- `primary-fixed`: `#63f7ff`
- `primary-fixed-dim`: `#00dce5`
- `secondary`: `#d7ffc5`
- `secondary-container`: `#2ff801`
- `secondary-fixed`: `#79ff5b`
- `secondary-fixed-dim`: `#2ae500`

## Typography
The typography system balances futuristic geometry with high-utility readability.
- **Orbitron:** Used exclusively for headers and brand-level callouts. It should always have a slight letter-spacing to enhance the "tech-stencil" feel.
- **Inter:** The workhorse for all long-form reading and interface descriptions. It provides a human touch within the machine-like environment.
- **JetBrains Mono:** Used for all technical specifications, timestamps, and biometric readings. It reinforces the clinical, "under-the-hood" nature of the product.

## Layout & Spacing
The design system utilizes a **12-column fluid grid** for desktop and a **4-column grid** for mobile.
- **Modular Rhythm:** All spacing is derived from a 4px base unit. 
- **Scanlines:** Backgrounds should feature a subtle horizontal scanline pattern (1px height, 4px apart, 5% opacity) to evoke CRT/Neural-Link displays.
- **The "HUD" Effect:** Large margins (32px+) on the edges of the screen create a Head-Up Display feel, pushing the content toward the center while framing it with technical metadata in the corners.

### Spacing Tokens
- `xs`: 4px
- `sm`: 8px
- `md`: 16px
- `lg`: 24px
- `xl`: 40px
- `grid-gutter`: 16px
- `grid-margin`: 32px

## Elevation & Depth
Depth is achieved through **Glassmorphism** rather than traditional shadows.
- **Surface 1:** Base background (`#050A0E`).
- **Surface 2:** Semi-transparent Navy (`#0D1B2A` at 60% opacity) with a 12px backdrop blur and a 1px border (`#F0F4F8` at 10% opacity).
- **Surface 3:** Elevated state for modals or hovered cards. Increase opacity to 80% and add a subtle primary-color inner glow (1px spread).
- **Light Source:** Treat the screen as the light source; elements do not cast shadows downward, they emit light outward.

## Shapes
This design system uses a **Sharp (0px)** roundedness philosophy. 
- Corners must remain at 90 degrees to maintain a clinical, precision-machined look.
- **Decorative Chamfers:** For high-level containers, use a 45-degree clipped corner (8px offset) on the top-right or bottom-left to emphasize a futuristic, "military-grade" aesthetic.

## Components
- **Buttons:** Ghost-style by default with 1px Cyan borders. On hover, fill with Cyan and set text to Background color. Add a "glitch" animation on active state.
- **Cards:** Glassmorphic panels with subtle "Scanline" textures. Use a 1px border on all sides. Top-right corner should display a "Data ID" using JetBrains Mono (e.g., `REF.770-X`).
