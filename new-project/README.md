# PIERZ — Customer prototype

Customer-only laundry marketplace for Trójmiasto. No provider or administrator screens, transport or real payment processing.

- [Development rules](AGENTS.md)
- [Setup](SETUP.md)
- [UI/UX Pro Max](.agents/skills/ui-ux-pro-max/SKILL.md)
- [Unslop](.agents/skills/unslop/SKILL.md)

Live: https://dejanxmkd.github.io/business_idea/new-project/

Development scenario controls: append `?demo=1` to the URL. All providers, orders, locations and messaging are demonstration data. Browser storage persists orders and account preferences.

React, TypeScript, Tailwind v4, Untitled UI React / React Aria controls and Lucide. Map hover preview uses the existing Radix primitive. Pricing follows the existing specification: standalone services, washing/drying package and fixed extras by total weight brackets.

Fullscreen OpenStreetMap raster tiles via Leaflet (no API key), constrained to Trójmiasto; illustrative provider price tags with hover cards. Public tiles are for light prototype use subject to https://operations.osmfoundation.org/policies/tiles/; use an appropriate tile provider for production traffic. Mobile floating list and map toggle. Max order weight 15 kg, subject to provider capacity. Floating navigation and drawer remain. [Visual audit](design-system/pierz/AUDIT.md).

Design source of truth: [DESIGN.md](DESIGN.md). [Free Untitled UI source kit](design-system/untitled-ui/SOURCE.md). The active visual system follows the user-uploaded Airbnb alpha DESIGN.md (2026-05-12), adapted to the approved PIERZ map-first structure. Older reference kit is archival. Chat is strictly locked for both participants until washer acceptance; the prototype enforces this locally, not on a server.
