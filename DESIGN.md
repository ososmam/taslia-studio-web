---
name: Taslia Studio
description: A shape-sorter toybox for a small family-games studio; red field, lacquered toy pieces, ink slots.
colors:
  logo-red: "#b91f25"
  red-deep: "#8f1519"
  ink: "#14110f"
  paper: "#ffffff"
  toy-yellow: "#ffd23f"
  toy-cyan: "#1fb5e8"
  toy-pink: "#f0287a"
  toy-green: "#3bc45a"
  on-red-soft: "#ffd9d6"
  ink-band-text: "#f3ebe2"
  muted: "#5c524b"
  line: "#eadfd2"
typography:
  display:
    fontFamily: "Baloo 2, Baloo Bhaijaan 2, sans-serif"
    fontSize: "clamp(2.75rem, 7.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Baloo 2, Baloo Bhaijaan 2, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Baloo 2, Baloo Bhaijaan 2, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 800
    lineHeight: 1.1
  body:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Baloo 2, Baloo Bhaijaan 2, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  field: "12px"
  tag: "18px"
  slot: "28px"
  tray: "36px"
  pill: "99px"
spacing:
  gutter: "16px"
  slot-gap: "clamp(14px, 2vw, 24px)"
  section: "clamp(96px, 14vh, 160px)"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.toy-yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "16px 28px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "16px 28px"
  slot:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.slot}"
  slot-tag:
    backgroundColor: "{colors.toy-yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.tag}"
    padding: "12px 16px"
  tray:
    backgroundColor: "{colors.logo-red}"
    rounded: "{rounded.tray}"
  nav-link:
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "11px 16px"
  input-admin:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "10px 12px"
---

# Design System: Taslia Studio

## Overview

**Creative North Star: "The Shape-Sorter Toybox"**

The logo's scattered shapes became physical toy pieces, and every game is a slot they drop into. The home page is a solid field of logo red; lacquered pieces in four toy colors fall onto it with a springy bounce, sit with a visible thickness edge, and multiply into new colors where they overlap. Games live in dark ink slots cut into the field, each one full-height cover art with a colored tag at the bottom, and the open end of the row is the floor the pieces land on.

Density is low and the type is big. Chunky rounded display (Baloo 2, Baloo Bhaijaan 2 in Arabic) carries every headline and action; Rubik carries reading. Reading pages (games list, studio, legal) drop to plain white so the red stays the brand ground and the text stays easy. The admin is the same tokens, quiet: white cards on white, yellow and cyan only as state.

The world is bilingual and mirrored: English LTR and Arabic RTL share every component, using logical properties throughout. Rejected along the way: cream reading pages, gradients, glass.

**Key Characteristics:**
- Logo red as a solid field, never a tint or gradient.
- Four lacquered toy colors reserved for pieces, actions, and game tags.
- Depth as a physical object: solid ink thickness edge plus a soft drop.
- 3:4 ink slots with an inset hole shadow and full-bleed cover art.
- Pill buttons, generous radii, spring motion that respects reduced motion.

## Colors

One loud ground (logo red), one dark material (ink), and a small box of lacquered toy colors.

### Primary
- **Logo Red** (logo-red): the home field and game page ground, and the tray inside the ink studio band. Red owns the brand pages.
- **Deep Red** (red-deep): the footer only, a step darker so the page ends without leaving the red world.

### Secondary
- **Toy Yellow** (toy-yellow): the primary action color (pill CTA, store buttons), the default slot tag, focus outlines, and text selection.
- **Toy Cyan** (toy-cyan): a piece color; also the focus outline and input focus border on white pages, where yellow would vanish.
- **Toy Pink** (toy-pink): a piece color; the filled socket in the first empty slot.
- **Toy Green** (toy-green): a piece color.

### Neutral
- **Ink** (ink): slot interiors, the studio band ground, body text on white, and the thickness edge of every lifted object.
- **Paper White** (paper): reading pages and admin surfaces; the light cross piece on the red field.
- **Soft Red Text** (on-red-soft): secondary text on red (hero sub, game tagline, footer fine print).
- **Ink Band Text** (ink-band-text): body text on the ink band, a warm off-white.
- **Muted** (muted): ledes and secondary text on white.
- **Line** (line): dashed empty-slot borders and input strokes on white.

### Named Rules
**The Red Owns The Ground Rule.** Logo red is a solid field, never a tint, gradient, or accent stripe. On the ink band, red returns as the tray the pieces sit in.

**The Toybox Rule.** Yellow, cyan, pink, and green appear only on pieces, actions, game tags, and focus or state. They are never section backgrounds or body text colors.

**The White Reading Rule.** Long reading happens on plain white. Cream and tinted paper were tried and rejected.

## Typography

**Display Font:** Baloo 2 (Latin) with Baloo Bhaijaan 2 (Arabic), weights 600 and 800; Arabic pages put Baloo Bhaijaan 2 first.
**Body Font:** Rubik (Latin and Arabic), weights 400, 500, 700.

**Character:** Baloo is round, heavy, and friendly like a toy label; Rubik is soft-cornered enough to sit beside it and stays plain for reading.

### Hierarchy
- **Display** (800, clamp 2.75rem to 6rem, line-height 0.95): the hero headline, stacked one phrase per line. Game titles use clamp 3rem to 5.5rem.
- **Headline** (800, clamp 2.25rem to 4rem, 0.95, max 16ch): section headings. Legal page h1 runs clamp 2.5rem to 4.25rem.
- **Title** (800, 1.2 to 1.4rem): buttons, slot tags, game tagline (700).
- **Body** (400, 1.0625rem, 1.6): reading text; ledes at 1.2rem. Hero sub max 34ch, ledes 52ch, legal documents 70ch.
- **Label** (600, 1.05rem, 1): navigation links in display face.

### Named Rules
**The Arabic Leading Rule.** Arabic headings reset to line-height 1.25 and letter-spacing 0. The tight Latin setting (0.95, -0.02em) clips Arabic ascenders and joins.

**The Display For Action Rule.** Every button, nav link, and tag is set in the display face at 600 or 800. Rubik never sets an action.

## Layout

A single centered container (max 1200px with a 16px gutter on each side). Brand pages stack full-bleed bands: red field (header, hero, slot row), ink studio band, deep-red footer. Sections breathe with clamp(96px, 14vh, 160px) above and clamp(64px, 10vh, 120px) below.

The slot row is a 4-column grid (gap clamp 14px to 24px): games first, then dashed empty slots, then the open "landing" cells where the hero pieces come to rest. On desktop the landing stands up into the hero's empty right column so pieces settle inside the first viewport. Studio and game pages use a two-column split (1.1fr / 1fr, and a 380px slot beside text).

At 760px and below: the slot grid goes to 2 columns, two-column splits stack, the wordmark hides beside the logo, and the landing becomes its own full-width row under the slots.

## Elevation & Depth

Depth is physical, not ambient. Every lifted object is a lacquered block: a solid ink thickness edge directly below it plus a soft drop shadow beneath that. Holes go the other way, with an inset top shadow so slots and trays read as cut into the surface. There is no glass, blur, or gradient depth.

### Shadow Vocabulary
- **Lift** (`0 6px 0 rgba(20,17,15,0.9), 0 14px 24px rgba(20,17,15,0.25)`): buttons and the game page slot.
- **Piece edge** (`drop-shadow(0 6px 0 rgba(20,17,15,0.9)) drop-shadow(0 14px 18px rgba(20,17,15,0.25))`): the same lift as an SVG filter, so it follows each piece's outline.
- **Tag edge** (`0 4px 0 rgba(20,17,15,0.85)`): slot tags; also the admin's smaller button.
- **Slot hole** (`inset 0 12px 0 rgba(0,0,0,0.35)`): game slots.
- **Tray hole** (`inset 0 14px 0 rgba(0,0,0,0.3)` on red, `0.4` on ink): trays holding pieces.

### Named Rules
**The Lacquered Block Rule.** A lifted thing always gets both layers: the solid ink edge and the soft drop. The edge alone looks flat and brutalist; the drop alone looks like a generic card.

**The Press Rule.** Pressing a button pushes it into its edge (translateY 4px, edge shrinks to 2px). Hover raises it 3px.

## Shapes

Everything is rounded and toy-like. Pill radius (99px) for buttons and nav; slot corners 28px; trays 36px; tags, admin cards, and notes 18px; inputs 12px. The logo tile has 14px corners and a white ring.

The signature forms are the five toy pieces drawn from the logo: triangle with rounded feet, circle, round-joined hexagon, rounded square (16 of 100), and plus. They are inline SVG, placed by percentage inside their container, scaled by a size variable, and rotated a few degrees. Slots are always 3:4; trays 4:3.

## Components

### Buttons
Chunky, glossy, pressable.
- **Shape:** full pill (99px).
- **Primary:** toy yellow, ink text, display 800 at 1.2rem, 16px 28px, Lift shadow. Arrow icon (inline SVG, mirrored in RTL) follows the label.
- **Hover / Active:** rises 3px on a spring; active pushes down 4px into a 2px edge.
- **Ghost:** transparent with a 3px inset ring in currentColor (white on the ink band).
- **Disabled:** 50% opacity, no motion.

### Game Slot (signature)
- **Shape:** 3:4, 28px corners, overflow clipped.
- **Fill:** ink, with full-bleed cover art (object-fit cover) and the Slot hole inset shadow.
- **Tag:** an 18px-radius block pinned 12px from the bottom and sides, filled with the game's own color (default yellow), title in display 800, tagline in Rubik 500 below, Tag edge shadow.
- **Hover:** the slot rises 14px and tilts -1deg on a spring; the art scales to 1.04.
- **Empty:** transparent with a 4px dashed border (white 45% on red, line on white), a 72px socket shape and "next game" label in display 700. The first empty slot on the home row has a filled pink socket that drops in.
- **Game page:** a single slot uses Lift instead of the hole and does not move on hover.

### Toy Pieces (signature)
- Absolutely placed SVG shapes in the four toy colors (plus one white cross on the red field), with the Piece edge filter.
- On the red field they use multiply blend so overlaps form new colors; white pieces and pieces inside trays use normal blend.
- On load each piece drops from above the viewport with a -50deg spin over 1.3s on the spring curve, staggered 0.12s.
- Pieces drift up to 40px away from the pointer within 320px, easing back over 0.6s. All of it turns off under reduced motion.

### Tray
A rounded 4:3 bin (36px) with an inset top shadow that holds a cluster of pieces. Red on the ink band, ink elsewhere.

### Navigation
Display 600 at 1.05rem, pill padding 11px 16px, no underline. Hover fills a pill: white 16% on red, ink 7% on white. The language switch is the last item, labelled in the other language. Footer nav is plain Rubik links that underline on hover.

### Inputs / Fields (admin)
- **Style:** white, 2px line-colored stroke, 12px radius, 10px 12px padding; fieldsets are white 18px cards with a 1px line border.
- **Focus:** border turns toy cyan, no outline.
- **Disabled:** muted text.

## Do's and Don'ts

### Do:
- **Do** fill brand pages with solid logo red and end them on deep red.
- **Do** give every lifted object both Lift layers, and every hole an inset top shadow.
- **Do** keep game slots at 3:4 with full-bleed art and a tag in the game's own color.
- **Do** use the yellow focus outline (3px, 3px offset) on red and ink, and cyan on white.
- **Do** use logical properties and mirror directional icons so Arabic RTL matches English.
- **Do** use the spring curve (cubic-bezier(0.3, 1.6, 0.5, 1)) for drops, lifts, and hover rises; it overshoots on purpose. Use ease-out for drift and fades.
- **Do** switch off all animation and transitions under prefers-reduced-motion.

### Don't:
- **Don't** use gradients, glass, or blur anywhere.
- **Don't** use toy colors as section backgrounds or text colors.
- **Don't** set reading pages on cream or tinted paper; they are white.
- **Don't** use the solid ink edge without its soft drop.
- **Don't** set buttons or tags in the body face.
