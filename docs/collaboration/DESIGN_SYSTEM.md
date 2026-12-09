# The Vision Procurement — Marketplace Design System
Version: 1.0 · Status: approved design direction · 2026-12-09
Design authority: ChatGPT (proposal/review). Final approval: Product Owner.

## Foundation
Brand: The Vision Procurement. Unified Champagne & Graphite language, with balanced use of Graphite Premium.
Marketplace and customer surfaces are predominantly light. Graphite is used for navigation, selected promotional panels, order summary and strategic highlights. Backoffice may use stronger graphite presence, subject to separate approval.
Do not introduce navy/dark-blue as the brand foundation.

## Core tokens
| Token | Value | Purpose |
|---|---|---|
| brand.gold | #BE9C50 | Primary actions, accent, selected states |
| brand.goldHover | #AA873A | Hover for primary action |
| brand.graphite | #222325 | Deep panels/sidebar |
| brand.deepGraphite | #171819 | Dark footer/contrast |
| surface.base | #F6F3ED | Champagne Pearl background |
| surface.silver | #E8E8E5 | Satin Silver background |
| surface.card | #FFFFFF | Forms/product cards |
| surface.ivory | #FBFAF7 | Warm Ivory |
| text.primary | #202124 | Main text |
| text.secondary | #676761 | Supporting text |
| border.default | #DEDAD3 | Light divider |
Values correspond to the accepted concept and the current implementation. Confirm accessible contrast in real UI (especially small gold text).

## Typography
Primary: Plus Jakarta Sans. Desktop H1 40–48px, H2 30–36px, body 15–16px. Mobile H1 30–36px, H2 25–30px, body 14–16px. Accessible line heights, no all-caps paragraphs.

## Components
- Product cards: white, 16px rounded, 4:3 image, clear item title, sourcing mode and either confirmed price or quotation message. Never pretend unconfirmed price is final.
- Order cards: reference, description, meaningful status and next action; graphite permitted as a focal surface.
- Quotation cards: status, validity, value when confirmed, linked actions.
- Inputs: exterior labels, accessible error/help states; typical target height 44–48px.
- Buttons: Gold primary, light-outline secondary, Graphite for context, destructive separately.
- Tables: compact but legible with mobile adaptation; focus rings on all controls.
- Semantic states: completed, in review, in transit, rejected, draft; text + colour (never colour only).
- Corners: 8/12/16/20px scale; pills for appropriate actions.
- Spacing: 8px base with smaller adjustments.

## Motion
Card lift up to 4px, image zoom around 1.03, ~250–300ms. Keep restrained; respect prefers-reduced-motion. Avoid decorative motion obstructing procurement processes.

## Approved Marketplace Homepage approach
Editorial Search hero: cinematic China→Mozambique logistics imagery, left editorial headline, prominent search, direct access to catalogue and assisted procurement. Then categories, featured products, graphite sourcing CTA, buying/import steps, benefits and footer. Follow the approved wireframe at referencias/wireframe-homepage-aprovado.png. Wireframe is reference only: interface elements must remain semantic, editable and responsive.

## Important scope
This document is for UI/UX, not permission to fabricate business facts. Pending real supplier data, use clearly labelled illustrative imagery/data. No automatic logistics-pricing engine in this phase.

## Review checklist
Desktop 1440 / tablet 768 / mobile 390; keyboard navigation; focus; image cropping; legible text; no horizontal overflow; clear CTAs; faithful brand and layout. Implementation is subject to visual review and Product Owner approval.
