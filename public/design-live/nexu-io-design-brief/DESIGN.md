# Fractera, the letter wheels: Design System

Written on 2026-12-25 by the method of the design-brief skill (nexu-io/open-design, `skills/design-brief`, Apache-2.0) from the brief in
[BRIEF.md](BRIEF.md). Every colour, font and distance below is a token of the skill's table 2.1. Where the page goes past a line of the
skill, the line says so.

## Visual Theme & Atmosphere
- Mood: professional_minimal
- Feel: clean, confident, restrained
- References: none. The skill names references only for editorial and brutalist.

## Color Palette & Roles
- Background: #FFFBEB
- Surface: #FEF3C7
- Text primary: #451A03
- Text secondary: #92400E
- Accent: #10B981
- Accent hover: #059669
- On the page: the wheels are #451A03 with words in #FEF3C7; a wheel that is still open, and the day half of an hour wheel, is #92400E.
  The line is #10B981 on a wheel and #059669 on the ground, because #10B981 on #FFFBEB is only 2.45 : 1.

## Typography Rules
- Display: Space Grotesk, 700, clamp(2rem, 5vw, 3.5rem). The brief asked for Clash Display; its licence forbids giving the font file
  through a repository, and ours is public.
- Body: DM Sans, 400, 1rem/1.6
- Mono: JetBrains Mono, 400, 0.875rem. The page has no code on it and does not load it.
- On the page: 1rem is 18 px on a wide window and 17 px on a phone. The first headline, the last one and the words on the wheels are larger
  than the clamp allows: they are the drawing. A word next to the line is lighter (400) than the one on it (700).

## Component Stylings
- Buttons: rounded-md (6px), accent background, contrast text #451A03 (5.90 : 1)
- Quiet buttons: no background, a 3px border in #451A03
- Cards: surface background, 12px radius. The subtle border is left out: at 8 % opacity it would be a seventh colour.
- Inputs: transparent background, bottom border. The page has none; brief-preview.html shows one.

## Layout Principles
- Max width: 1200px for text and the table; the drums take the whole window
- Grid: asymmetric. Rows of unequal length start at one line on the left.
- Section spacing: 72px (density=balanced)
- Content padding: 24px/40px (density=balanced); 18-20 px at the sides of a phone

## Depth & Elevation
- Shadows: none
- Borders: 1px solid #92400E between the rows of the table and the questions

## Do's and Don'ts
- DO use the declared color tokens exclusively.
- DO maintain consistent section spacing.
- DO ensure all text meets WCAG AA contrast ratio.
- DON'T invent colors outside the palette.
- DON'T add decorative shadows.
- DON'T use more than 2 display/body typefaces.
- DON'T put text on #059669: neither #451A03 (3.97 : 1) nor #FFFBEB (3.63 : 1) can be read on it well enough.

## Responsive Behavior
- Breakpoints of the skill: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
- On the page: under 992px the drums turn and their wheels become bands, one under another; under 700px everything is one column
- Desktop: full layout, text within the max width
- Images: fluid, max-width 100%, maintain aspect ratio

## Agent Prompt Guide
- Do NOT invent colors outside this palette.
- Do NOT add box-shadows.
- Accent color appears maximum 3 times per viewport. Here: the line, and at most one button.
- All interactive elements need :focus-visible outline.
- exclude=none: the brief forbids nothing more. A wheel may turn, but only after a person asked for it.
