# PIERZ initial customer design direction

User-approved structure takes precedence over generic skill suggestions: a persistent fullscreen map, separate floating left navigation, separate left washer drawer, and no new pages. The list alone scrolls. Search, city, service chips and four filters stay visible; heading compacts during scroll. On phones the same drawer becomes a bottom sheet above bottom navigation. The initial geography is Trójmiasto (All, Gdańsk, Sopot, Gdynia).

Visual direction: practical, compact, Uber-inspired service marketplace. Neutral white surfaces, graphite text, restrained blue focus/selection, subtle green availability text, no decorative gradients. Square rounded avatar tiles; available capacity in kg is emphasized, not per-kg prices. Initials and demo records are placeholders. Controls use official shadcn primitives and Lucide icons.

This first version is layout and browsing only; no order creation, payments, or chat yet. Chat must only become available after an order is created/accepted. No pickup/delivery. The map uses CARTO light tiles with OpenStreetMap attribution and demo markers.

The four filter definitions (sort, capacity, availability, rating) and neutral palette are provisional implementation decisions. English and Polish UI strings are provided. UI/UX Pro Max and Unslop written guidelines were consulted, but their scripts and automated checks were not executed in this environment.
