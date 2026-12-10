# PIERZ DESIGN.md — map-first customer experience

## Authority
Approved direction: Untitled UI React (MIT), with Uber-inspired layout with PIERZ Ocean Blue palette. The active component implementations are in src/components/untitled; original free components and license are preserved in design-system/untitled-ui. Airbnb is archived reference only, not active styling. Read README, AGENTS, UI/UX Pro Max and Unslop instructions before edits.

## Foundation
Inter Variable (self-hosted, swap). Ocean Blue #126B82, deep hover #0D5368, ink #172C36, white #FFFFFF, selected tint #E7F4F7, muted #F1F5F6, secondary text #536772, hairlines #E0E8EB, input #81949D. Semantic status colors and amber ratings are distinct. One active light scheme; centralized tokens in src/index.css. 4px spacing scale, controls 8px radius, compound search 12px, panels 16px. Screen titles 22px, section titles 18px, body 14–16px, metadata 12px. No gradients. Quiet layered elevation for floating elements.

## Shell
Map is an absolute fullscreen layer (inset:0) behind everything, not a split-pane. Floating 64px icon-only rail and 432px drawer with 16px gap; 400px on tablet. No logo or permanent nav labels. Mobile floating bottom nav and drawer, with a Map/List toggle giving unrestricted map access. Nested details keep full available drawer height. Header/footer stay fixed while content scrolls. Map is lazy-loaded independently, using Leaflet/OSM with attribution; keep existing reliable map engine rather than add another dependency. City bounds and approximate demo prices for Gdańsk/Gdynia/Sopot only; stable irregular positions; map tags white/selected Ocean Blue and hover previews.

## Controls
Untitled UI original React Aria button, tooltip and slider implementations adapted to PIERZ tokens; React Aria input, textarea, select and modal wrappers use matching visual recipes. Map hover card uses Radix primitive for pointer/focus preview, no active shadcn components. Existing Lucide icons retained for functional and laundry-specific coverage; no extra icon bundle.
Search and location stacked in one 12px bordered white container, 48px each, one horizontal divider, no gap. Search leading icon, clear action, focus within; city dropdown with listbox and selected check. Compact chips, selected tinted rows and Ocean Blue primary buttons, no visible radios. Full-width 48px primary CTA, 44px touch targets, accessible labels, visible focus, disabled/empty/error states.
All screens use the same controls: Explore, provider details, service config, checkout, orders, timeline, chat, updates, profile, review, dialogs. Existing business logic retained. 1–15kg subject to capacity, fixed extra weight brackets. No transport. Both parties blocked from chat until explicit washer acceptance; terminal accepted orders are read-only. Local demo only; server authorization required for production.

## Performance and verification
Keep map chunk lazy, avatars lazy/async with fallback, no extra runtime UI kit or map engine. Preserve compiled GitHub Pages fallback and live script verification. CI runs UI/UX Pro Max queries, build and responsive browser tests. Unslop passes: spacing, color, icons, copy, typography, layout, details, visuals, motion; record source and browser verification separately.

Accessibility polish: visible control boundaries, 44px search/filters/nav targets, invalid field hints and autocomplete, focus on nested panel, selected language semantics, safe-area and short landscape rules. The Ocean Blue palette and layout are unchanged.

## Minimal list direction
Flat rows rather than cards: small circular portraits, name and rating, secondary metadata, right-aligned per-kg price and capacity. No row elevation or surrounding boxes; one quiet divider. Service and extra selections are flat rows with small check controls; no individually bordered tiles. Order status is a small semantic dot plus label, not a filled badge. Order tabs use a single underline. Map popover is compact, and elevation belongs only to floating panels and overlays. Preserve all services, price data, accessibility and navigation.
