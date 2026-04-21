# Design Brief

## Tone & Differentiation
Premium futuristic tech portfolio with glassmorphism, smooth motion choreography, and high-end digital craftsmanship. Dark-first with intentional light mode. Emphasis on elegant restraint, not visual noise.

## Color Palette (OKLCH)

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| background | 0.98 0 0 | 0.10 0 0 | Main canvas |
| foreground | 0.15 0 0 | 0.94 0 0 | Primary text |
| card | 0.95 0 0 | 0.16 0 0 | Elevated surfaces |
| primary | 0.50 0.16 257 | 0.70 0.24 257 | Electric blue accent |
| accent | 0.65 0.24 142 | 0.75 0.28 142 | Cyan glow highlight |
| destructive | 0.55 0.22 25 | 0.65 0.19 22 | Error/delete states |
| border | 0.88 0 0 | 0.24 0 0 | Subtle dividers |
| muted | 0.90 0 0 | 0.24 0 0 | Secondary content |

## Typography
| Layer | Font | Weight | Size | Usage |
|-------|------|--------|------|-------|
| Display | Bricolage Grotesque | 600–900 | 2.5rem–4rem | Hero titles, section heads |
| Body | DM Sans | 400–600 | 1rem | Copy, descriptions, body text |
| Mono | Geist Mono | 400–500 | 0.875rem | Code blocks, technical details |

## Structural Zones

| Zone | Background | Treatment | Purpose |
|------|-----------|-----------|---------|
| Header/Nav | Glass overlay (dark mode) | backdrop-blur, 20% white border | Floating navigation, persistent context |
| Hero | Gradient mesh background | Subtle radial glow, particle effects | High-impact entry, name & title focal |
| Content sections | Solid bg alternating muted | Glass cards with glow on hover | Card-based editorial rhythm |
| Footer | Minimal glass footer | Subtle border-top, reduced opacity | Clean close without visual weight |

## Elevation & Depth
- **Glass cards**: backdrop-blur-xl, bg-black/20 (dark), border-white/10, shadow-md
- **Glow accents**: shadow-lg with cyan/green/purple/orange 20% opacity
- **Hover states**: Slight lift (scale 1.02), enhanced glow intensity
- **No depth through color alone**: Layering via opacity + blur + shadow hierarchy

## Spacing & Rhythm
- **Container**: Max-width 1280px, padding 2rem responsive
- **Vertical rhythm**: 1rem base unit, stack sections 4rem apart
- **Gap density**: Cards 1.5rem gap, flexible grid 4 cols → 2 cols → 1 col mobile
- **Breathing room**: 30% whitespace in all sections for luxury feel

## Component Patterns
- **Buttons**: Primary (blue), secondary (muted), text (transparent). All with smooth transitions, no hard edges.
- **Cards**: Glass effect, glow on hover, smooth 300ms transition. Title + meta + action.
- **Tags/Pills**: Rounded-full, compact padding, muted background with foreground text.
- **Inputs**: glass-dark border, focus ring primary, placeholder muted-foreground.

## Motion & Choreography
- **Base transition**: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- **Entrance**: AOS fade-up, fade-left/right, zoom-in with stagger (100ms increments)
- **Hover**: +0.2s scale + glow intensify
- **Floating**: 3s ease-in-out infinite (subtle 20px vertical drift)
- **Glow pulse**: 2s ease-in-out infinite for accent emphasis

## Constraints & Anti-Patterns
- No rainbow gradients. Max 2 colors per gradient.
- No excessive blur (max backdrop-blur-xl, no blur-3xl on text).
- No bouncy easings (stick to cubic-bezier, ease-in-out).
- No glass on text (only on containers, buttons, surfaces).
- Accessibility: Ensure 4.5:1 contrast on all text. ARIA labels on interactive elements. RTL layout for AR/UR.

## Signature Detail
Cyan glow accent shadows beneath interactive elements, creating a subtle "hover-ready" state even at rest. Combined with glassmorphism cards and smooth 300ms transitions, this becomes the distinctive visual hallmark of the portfolio.

## Language & RTL
- Primary: English, Chinese, Arabic, Urdu, Turkish
- RTL support: Arabic & Urdu swap flex directions, text alignment, and border positions
- UI strings managed via Context API + localStorage persistence
