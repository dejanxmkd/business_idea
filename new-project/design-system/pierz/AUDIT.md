# Unslop + UI/UX Pro Max — customer redesign
Source-level nine passes:
1. Spacing: 16px floating edges, compound search without gap, 20px drawer gutters and 44–48px controls.
2. Color: one ink/white palette, semantic colors only.
3. Icons: consistent Lucide stroke; no logo, accessible icon-only navigation with Untitled tooltip.
4. Copy: concise search and location; preserve PL/EN and accepted-request chat explanation.
5. Typography: Inter Variable and a clear 12/14/16/17/22 scale.
6. Layout: truly fullscreen map, floating desktop/mobile panels; independent header/footer and scroll.
7. Details: shared React Aria controls, focus/pressed states, no radios, map/list toggle on mobile.
8. Visuals: real OSM tiles and approximate demo markers, lazy photos, no decorative imagery.
9. Motion: restrained transitions and reduced-motion override; independent map chunk.
CI validates build, joined search, city dropdown, fullscreen bounds, mobile toggle, customer navigation and acceptance chat gate. Visual screenshots produced by tests are not a substitute for human inspection.
Unslop: Damir Sokolovsky, CC BY 4.0. Untitled UI upstream: MIT. 

Performance follow-up: Tailwind sources explicitly limited to active customer files, excluding archived kits and generated bundles. Details slider and confirmation dialog lazy-loaded on demand. Map remains independent.

## Ocean Blue cascade audit
Found direct neutral Tailwind colors competing with global tokens, duplicated panel width/radius/shadow, global focus overrides, disabled/hover overrides and !important search/mobile rules. Consolidated palette in index.css, moved embedded/joined controls into React Aria variants, removed inactive dark theme, centralized panel sizing and CTA/selection states. Only reduced-motion accessibility override retains !important. Intentional layout selectors and map inline coordinates remain. Browser computed-style checks added. No functional or layout redesign.

## Follow-up — 2026-12-10, both skills
Direction: local laundry exchange for residents; calm, precise, neighborly; coastal water and clean fabric; real map and provider availability are the content moments; signature is the synchronized price tag. Light polish, not a new visual identity.
1. Spacing: search clear and chips 44px, consistent group spacing, section title gap 16px.
2. Color: retain Ocean Blue; stronger input boundary for non-text contrast.
3. Icons: remove forced check size, align rating icon; unread count exposed.
4. Copy: shorter search placeholder; errors identify specific invalid profile fields.
5. Typography: 18px section title and unchanged Inter scale.
6. Layout: respect top safe areas, compact short-height landscape headers and modal overflow.
7. Details: native autocomplete, inline invalid fields, nested-panel focus, keyboard slider label, language pressed state.
8. Visuals: keep the actual map and demo portraits; no decorative additions.
9. Motion: restrained pressed feedback; keep reduced-motion behavior.
Source review found no gradient, fake badge, decorative emoji or active archived UI styles. Browser tests extend to 375px/reduced motion and landscape, target sizes, search clear and slider keyboard operation. Visual inspection is not claimed solely from screenshot generation. UI/UX Pro Max targeted searches run in CI; output to be checked separately.

## Minimal list refinement
User explicitly rejected card styling. Preserve product and structure. Unslop: eliminate boxed selections and filled status pills, reduce avatar size, align pricing and metadata, remove redundant shadows, simplify tabs, retain one divider and one accent. Preserve full map, compound search, controls, touch targets, and customer rules. Browser smoke adds flat-row style checks.

## Uploaded Airbnb DESIGN.md implementation
Supersedes Ocean Blue. Source tokens, type, radii, white surfaces, quiet neutral selections and black stars replace prior palette globally. Keep flat provider/service/order lists, existing layout and interaction primitives. Deep Rausch CTA and ink disabled label are contrast adaptations, 48px joined search segments are deliberate layout preservation. Source leaves map appearance, hover/loading and full error states unspecified; retain current behavior. No Cereal redistribution, no travel-specific features. Both skills consulted; CI runs UX Pro Max and browser checks; visual inspection not inferred from screenshot generation.

## Washer listing reference refinement
Shared ProviderCard for Explore and map preview. Unslop review: one visual focus (portrait), 12px gap, flat hairline, ink rating, neutral metadata, exact per-kg price, no invented included services. UI/UX Pro Max: large clickable row, keyboard focus preserved, responsive wrapping, reserved image dimensions and lazy loading. No added dependency or altered pricing, order, chat or filters.

## Compact Explore filter polish
Found inherited secondary Button outline and old pressed-state Rausch CSS. Replace with explicit ghost controls and neutral inner pills; remove old rules and mobile padding overrides. Search remains joined, 44px segments, flat border. Results and sort/24h share a row. New computed-style tests verify single category row, neutral state, no outline, header height, 44px targets, category/sort/time interactions. Prior card smoke failed on a fully transparent Tailwind shadow serialization; remove the row shadow declaration and explicitly set none. Both skill guidelines applied, no unrelated screen changes.

## Washer profile tabs
Removed redundant photo/metadata from fixed header and scroll-dependent compact toggle. Reused React Aria Tabs with keyboard semantics and 44px targets, neutral underline, flat sections, minimal layout. Configuration remains outside tab state. Overview has only known demo provider data; review examples explicitly labeled, local completed-order reviews integrated. Smoke validates tab transitions, header and persisted weight. No unrelated changes.

## Price tag cleanup
Removed mixed Tailwind/CSS shadow, border and active state classes. Dedicated visual pill inside 44px hit target. Deterministic collision filtering uses original demo positions and active provider priority. No new dependency. Fixed prior profile Tabs TypeScript narrowing error in duplicated shell. New smoke checks hit size and non-overlap; both design skill guidelines consulted, no manual visual review claimed.

## Clarified home service tags
User meant All/Washing/Drying/Ironing, not map prices. Replace space-between with left-aligned natural sizing and 6px gaps. Thin outline, neutral selected treatment, 44px touch targets, unchanged multi-select and 24h control. Restore previous map appearance and remove unrelated marker test; retain profile-tab build fix. Source review using both skills; runtime checks in CI.

## Separate order configuration
User clarified Configure is an action, not a tab. Overview is the default profile, Reviews second. Sticky CTA opens a separate nested screen, compact back chevron, no tabs, unchanged pricing and inputs. Back restores Overview and preserves draft. Existing React Aria Tabs and Untitled buttons reused; no added dependencies. Both skills consulted. Added navigation, state retention and checkout tests. Manual visual verification not performed.

## Washer Overview polish
User screenshot: reduce empty spacing and improve visual hierarchy. Neutral icons only where they help identify information, two-column availability, portrait grouped with location/rating, compact rates with right-aligned currency and unit, concise drop-off and lock notes. Friendly Start order label avoids technical Configure or premature booking confirmation. Preserved flow, all prices and acceptance rule. Source-level Unslop/UX Pro Max guidance consulted. Added overview smoke assertions; no manual visual review claimed.

## Soft interaction pass
User requested removal of internal option separators and CTA arrow, Airbnb-like status pills and icon category controls. All status types mapped to shared semantic tokens; reused same status renderer in list, detail, chat, timeline and updates. Secondary outline fixed at shared button source, not screen overrides. Kept list section boundaries and map markers. Both skill guidelines consulted, computed-style checks added. No manual visual inspection claimed.

## Profile/chips/status refinement
Both skill source guidelines applied: larger portrait and drawer, preserve map space by matching map padding and marker exclusion to new width; consolidate rating tokens; remove check from softener and keep accessible aria-pressed state; clear privacy title/subtitle; grouped profile rows; compact horizontal service chips fix previous tablet header height failure; no dots in status pills, no unrelated blue status palette. Existing green/warning/error tokens and archived amber used with light tints; gold fill is previous PIERZ gold, not a claim of official Airbnb brand yellow. CI assertions for widths, gold stars, softener, privacy and dotless statuses. No manual visual inspection claimed.

## Quiet focus and map colors
Root cause of black focus: inset 2px ink ring on compound search and 1.5px ink on location. Replace with shared gray field border and soft focus surface; keep accessible keyboard indicators. Remove selected chip outline. Root cause of faded map: saturate(.38) filter on Leaflet tile pane. Restore unfiltered OSM colors without another dependency or external service. Both skill guidelines consulted, computed-style assertions for search and tiles. Manual real-tile visual check not performed.
