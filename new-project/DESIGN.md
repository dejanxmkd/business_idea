# PIERZ — Airbnb DESIGN.md implementation
## Authority
User-supplied airbnb.design.md, Airbnb alpha, Dov Azencot, 2026-05-12. Its exact visual tokens take precedence over the former Ocean Blue and older community reference. The existing Untitled UI / React Aria interaction primitives remain; no new dependencies. Unslop and UI/UX Pro Max guide accessibility and responsive details.
## Colors
Rausch #ff385c, active #e00b41, disabled #ffd1da, ink #222222, body #3f3f3f, muted #6a6a6a, muted-soft #929292, hairline #dddddd, hairline-soft #ebebeb, strong border #c1c1c1, canvas #ffffff, soft #f7f7f7, strong #f2f2f2, error #c13515, error-hover #b32505, legal #428bff, stars #222222, scrim #000000 at 50%. No sub-brand purple or magenta. Exact Rausch is the brand token; use the documented active Rausch on normal white-text CTAs for contrast, ink for selection controls and dark selected price markers. Disabled CTA text uses ink rather than white. PIERZ semantic success/warning remain for operational states only.
## Typography
Inter Variable (self-hosted), the source's recommended substitute for licensed Cereal. 22px/500 screen title, 20px/600 provider title, 16px/600 section title, 16px/400 body, 14px/400 compact body, 13px caption. 48px primary CTA, 16px/500 label. Ink ratings. 2% tighter display line height with Inter. 
## Shape and spacing
Source radii: 0, 4, 8, 14, 20, 32, full. Spacing 2, 4, 8, 12, 16, 24, 32, 48, 64. Flat rows with light dividers, no individually boxed cards. 14px floating panels, 8px form/action corners, circular avatars and icon buttons, one shadow tier on floating surfaces. Standard form field 56px, 2px ink focus boundary. Compound search stays vertically joined (two 44px segments) per approved PIERZ layout rather than horizontal Airbnb search. Tabs use ink underline. No added marketing nav, logo, travel property cards, wishlists or date pickers.
## PIERZ constraints
Fullscreen OSM map (map styling is explicitly not specified in the upload), floating navigation and drawer, 432px desktop/400px tablet, mobile Map/List toggle, Gdańsk/Gdynia/Sopot. Keep all existing customer functionality and price logic. 1–15kg subject to provider capacity; no transport. Chat only after washer accepts, terminal accepted chat read-only. Demo only.
## Verification
Source-level polish and targeted skill searches; test current palette, layout, touch targets, keyboard slider and chat acceptance. Release verification must check exact build and Rausch CSS.

## Washer listing refinement — user reference
Explore and map previews share a photography-led horizontal component: 84px wide rectangular portrait (72px mobile), soft 14px corners, name and black rating at the top, location/distance, turnaround and capacity, and a bottom-aligned price with service basis. Metadata may wrap at narrow widths; never hide a provider name or price. Use actual current price basis and only describe a bundle if the rate includes both services. Keep available services visible when they exceed the quoted basis. Flat white list, no card shadows or separate boxed backgrounds. Other screens remain unchanged.

## Compact Explore filters
Keep the approved stacked Search/Location, with a quiet hairline and no search shadow. One left-aligned group of four text-only service chips with consistent 6px spacing: 32px outlined visual pill within a 44px touch target, white/hairline default and soft neutral fill with ink border selected. No distributed spacing, heavy fill, or coral text. Wrap only if needed on exceptionally narrow screens. Combine result count, demo label, compact sort dropdown and 24h toggle in a single toolbar. All filters are immediately accessible, no extra modal. Header target <=228px at supported sizes. Preserve filtering, city selection and sorting semantics.

## Washer place profile
Compact fixed header (back chevron and washer name only). Two classic equal-width underline tabs using React Aria: Overview (default) and Reviews. Overview contains availability and rates plus a sticky Start order CTA. Reviews contains the fictional aggregate, locally submitted completed-order reviews and explicitly labeled illustrative samples. Start order opens a separate nested screen with back chevron and title, no tabs. Existing service selections, weight, extras, instructions and live total remain in that screen. Back returns to Overview and reopening preserves the draft. Continue opens checkout. Chat remains unavailable before acceptance. Map and remaining customer screens unchanged.


Overview refinement: 80px portrait, rating and location with map pin, two compact side-by-side facts (clock and weight), flat service rate rows with neutral 20px icons, small /kg label, concise personal drop-off and acceptance privacy notes. Sticky Start order / Zamów usługę CTA with forward arrow uses existing primary color and opens the unchanged configuration screen; it does not submit a request. No extra cards, colors or actions.
